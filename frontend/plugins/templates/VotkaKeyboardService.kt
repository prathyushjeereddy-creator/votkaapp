package __PACKAGE__

import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.inputmethodservice.InputMethodService
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.HapticFeedbackConstants
import android.view.KeyEvent
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.inputmethod.EditorInfo
import android.widget.LinearLayout
import android.widget.TextView
import org.json.JSONObject
import java.io.File

/**
 * Votka Keyboard - a Gboard-like IME implemented procedurally in Kotlin.
 * Reads theme + preferences from <filesDir>/votka_config.json (written by the
 * companion app via expo-file-system; documentDirectory maps to filesDir).
 */
class VotkaKeyboardService : InputMethodService() {

    private var isShifted = false
    private var capsLock = false
    private var mode = MODE_LETTERS

    companion object {
        const val MODE_LETTERS = 0
        const val MODE_NUMBERS = 1
        const val MODE_SYMBOLS = 2
    }

    private data class Theme(
        val background: Int,
        val keyBg: Int,
        val keySpecialBg: Int,
        val keyText: Int,
        val keyTextSpecial: Int,
        val accent: Int,
        val keyRadiusDp: Int,
        val keyHeightDp: Int
    )

    private data class Settings(
        val theme: Theme,
        val haptics: Boolean,
        val sounds: Boolean,
        val autoCap: Boolean
    )

    private fun defaultTheme() = Theme(
        background = Color.parseColor("#1F2937"),
        keyBg = Color.parseColor("#374151"),
        keySpecialBg = Color.parseColor("#4B5563"),
        keyText = Color.parseColor("#F9FAFB"),
        keyTextSpecial = Color.parseColor("#E5E7EB"),
        accent = Color.parseColor("#A78BFA"),
        keyRadiusDp = 6,
        keyHeightDp = 48
    )

    private fun safeColor(hex: String?, fallback: Int): Int {
        if (hex.isNullOrBlank()) return fallback
        return try { Color.parseColor(hex) } catch (e: Exception) { fallback }
    }

    private fun loadSettings(): Settings {
        val def = defaultTheme()
        try {
            val file = File(filesDir, "votka_config.json")
            if (!file.exists()) return Settings(def, true, false, true)
            val json = JSONObject(file.readText())
            val t = json.optJSONObject("theme")
            val theme = if (t == null) def else Theme(
                background = safeColor(t.optString("background"), def.background),
                keyBg = safeColor(t.optString("key_bg"), def.keyBg),
                keySpecialBg = safeColor(t.optString("key_bg_special"), def.keySpecialBg),
                keyText = safeColor(t.optString("key_text"), def.keyText),
                keyTextSpecial = safeColor(t.optString("key_text_special"), def.keyTextSpecial),
                accent = safeColor(t.optString("accent"), def.accent),
                keyRadiusDp = json.optInt("key_radius", 6),
                keyHeightDp = json.optInt("key_height", 48)
            )
            return Settings(
                theme = theme,
                haptics = json.optBoolean("haptics", true),
                sounds = json.optBoolean("sounds", false),
                autoCap = json.optBoolean("auto_cap", true)
            )
        } catch (e: Exception) {
            return Settings(def, true, false, true)
        }
    }

    private val letterRows = arrayOf(
        "qwertyuiop",
        "asdfghjkl",
        "zxcvbnm"
    )
    private val numberRows = arrayOf(
        "1234567890",
        "-/:;()\$&@\"",
        ".,?!'"
    )
    private val symbolRows = arrayOf(
        "[]{}#%^*+=",
        "_\\|~<>€£¥•",
        ".,?!'"
    )

    override fun onStartInputView(info: EditorInfo?, restarting: Boolean) {
        super.onStartInputView(info, restarting)
        // Reset to letters on each new field, respect autoCap
        mode = MODE_LETTERS
        val settings = loadSettings()
        isShifted = settings.autoCap
        capsLock = false
        setInputView(buildKeyboardView())
    }

    override fun onCreateInputView(): View {
        return buildKeyboardView()
    }

    private fun rebuild() {
        setInputView(buildKeyboardView())
    }

    private fun buildKeyboardView(): View {
        val s = loadSettings()
        val container = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(s.theme.background)
            setPadding(dp(4), dp(8), dp(4), dp(8))
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            )
        }

        val rows = when (mode) {
            MODE_NUMBERS -> numberRows
            MODE_SYMBOLS -> symbolRows
            else -> letterRows
        }

        // Row 1
        container.addView(makeCharRow(rows[0], s))
        // Row 2
        container.addView(makeCharRow(rows[1], s))

        // Row 3: shift + middle chars + backspace
        val r3 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val shiftLabel = when {
            mode != MODE_LETTERS && mode == MODE_NUMBERS -> "=\\<"
            mode != MODE_LETTERS && mode == MODE_SYMBOLS -> "?123"
            capsLock -> "⇪"
            isShifted -> "⇧"
            else -> "⇧"
        }
        r3.addView(makeKey(shiftLabel, s, special = true, flex = 1.5f, onLongClick = {
            if (mode == MODE_LETTERS) {
                capsLock = true
                isShifted = true
                rebuild()
            }
        }) {
            when (mode) {
                MODE_LETTERS -> {
                    if (capsLock) {
                        capsLock = false; isShifted = false
                    } else if (isShifted) {
                        isShifted = false
                    } else {
                        isShifted = true
                    }
                    rebuild()
                }
                MODE_NUMBERS -> { mode = MODE_SYMBOLS; rebuild() }
                MODE_SYMBOLS -> { mode = MODE_NUMBERS; rebuild() }
            }
        })
        rows[2].forEach { c ->
            r3.addView(charKey(c, s))
        }
        r3.addView(makeKey("⌫", s, special = true, flex = 1.5f, onLongClick = {
            // delete word on long press
            currentInputConnection?.deleteSurroundingText(64, 0)
        }) {
            currentInputConnection?.deleteSurroundingText(1, 0)
        })
        container.addView(r3)

        // Row 4: mode switch, comma, space, period, enter
        val r4 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val modeLabel = if (mode == MODE_LETTERS) "?123" else "ABC"
        r4.addView(makeKey(modeLabel, s, special = true, flex = 1.5f) {
            mode = if (mode == MODE_LETTERS) MODE_NUMBERS else MODE_LETTERS
            isShifted = false; capsLock = false
            rebuild()
        })
        r4.addView(makeKey(",", s, special = true, flex = 1f) {
            currentInputConnection?.commitText(",", 1)
        })
        r4.addView(makeKey("space", s, special = false, flex = 4f) {
            currentInputConnection?.commitText(" ", 1)
        })
        r4.addView(makeKey(".", s, special = true, flex = 1f) {
            currentInputConnection?.commitText(".", 1)
        })
        r4.addView(makeKey("⏎", s, special = true, flex = 1.5f, accent = true) {
            handleEnter()
        })
        container.addView(r4)

        return container
    }

    private fun makeCharRow(chars: String, s: Settings): LinearLayout {
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        chars.forEach { c -> row.addView(charKey(c, s)) }
        return row
    }

    private fun charKey(c: Char, s: Settings): View {
        val display = if (mode == MODE_LETTERS && (isShifted || capsLock)) c.uppercaseChar().toString() else c.toString()
        return makeKey(display, s) {
            currentInputConnection?.commitText(display, 1)
            if (mode == MODE_LETTERS && isShifted && !capsLock) {
                isShifted = false
                rebuild()
            }
        }
    }

    private fun handleEnter() {
        val ei = currentInputEditorInfo ?: return
        val action = ei.imeOptions and EditorInfo.IME_MASK_ACTION
        if ((ei.imeOptions and EditorInfo.IME_FLAG_NO_ENTER_ACTION) == 0 &&
            action != EditorInfo.IME_ACTION_NONE && action != EditorInfo.IME_ACTION_UNSPECIFIED
        ) {
            currentInputConnection?.performEditorAction(action)
        } else {
            sendKeyChar('\n')
        }
    }

    private fun makeKey(
        label: String,
        s: Settings,
        special: Boolean = false,
        flex: Float = 1f,
        accent: Boolean = false,
        onLongClick: (() -> Unit)? = null,
        onClick: () -> Unit
    ): TextView {
        val theme = s.theme
        val tv = TextView(this).apply {
            text = label
            gravity = Gravity.CENTER
            setTextColor(if (special) theme.keyTextSpecial else theme.keyText)
            textSize = if (label.length > 1 && label != "space") 14f else 20f
            typeface = android.graphics.Typeface.DEFAULT
            background = roundedDrawable(
                when {
                    accent -> theme.accent
                    special -> theme.keySpecialBg
                    else -> theme.keyBg
                },
                theme.keyRadiusDp
            )
            isClickable = true
            isFocusable = true
        }
        val lp = LinearLayout.LayoutParams(0, dp(theme.keyHeightDp), flex)
        lp.setMargins(dp(3), dp(4), dp(3), dp(4))
        tv.layoutParams = lp

        tv.setOnClickListener {
            onClick()
            if (s.haptics) {
                tv.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
            }
            if (s.sounds) {
                tv.playSoundEffect(android.view.SoundEffectConstants.CLICK)
            }
        }

        if (onLongClick != null) {
            tv.setOnLongClickListener { onLongClick(); true }
        }

        tv.setOnTouchListener { v, e ->
            when (e.action) {
                MotionEvent.ACTION_DOWN -> v.alpha = 0.72f
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> v.alpha = 1f
            }
            false
        }
        return tv
    }

    private fun roundedDrawable(color: Int, radiusDp: Int): GradientDrawable {
        return GradientDrawable().apply {
            setColor(color)
            cornerRadius = dp(radiusDp).toFloat()
        }
    }

    private fun dp(v: Int): Int = (v * resources.displayMetrics.density).toInt()
}
