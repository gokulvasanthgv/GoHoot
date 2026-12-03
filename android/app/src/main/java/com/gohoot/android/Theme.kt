package com.gohoot.android

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

internal val answerColors = listOf(
    Color(0xFFA85D00), Color(0xFF116BC2), Color(0xFF087F64), Color(0xFFAF387D),
    Color(0xFF793FA8), Color(0xFFC9372C), Color(0xFF087E83),
)

internal val goHootOrange = Color(0xFFFF9B3D)
internal val goHootNavy = Color(0xFF151B2D)
internal val goHootIce = Color(0xFFD9E9F1)

private val light = lightColorScheme(
    primary = Color(0xFF984500),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFFFE0BD),
    onPrimaryContainer = Color(0xFF573000),
    secondary = Color(0xFF2D4659),
    onSecondary = Color(0xFFF6FAFE),
    secondaryContainer = Color(0xFFD9E9F1),
    onSecondaryContainer = Color(0xFF151B2D),
    tertiary = Color(0xFF235777),
    tertiaryContainer = Color(0xFFD9E9F1),
    onTertiaryContainer = Color(0xFF151B2D),
    background = Color(0xFFEDF4F8),
    onBackground = Color(0xFF151B2D),
    surface = Color(0xFFEDF4F8),
    onSurface = Color(0xFF151B2D),
    onSurfaceVariant = Color(0xFF4A6175),
    surfaceVariant = Color(0xFFDFEBF2),
    surfaceContainerLowest = Color.White,
    surfaceContainerLow = Color(0xFFF6FAFE),
    surfaceContainer = Color(0xFFDFEBF2),
    surfaceContainerHigh = Color(0xFFD9E9F1),
    surfaceContainerHighest = Color(0xFFCBDDE9),
    outline = Color(0xFF5D778A),
    outlineVariant = Color(0xFFA8BECD),
)

private val dark = darkColorScheme(
    primary = Color(0xFFFFC083),
    onPrimary = Color(0xFF151B2D),
    primaryContainer = Color(0xFFFFDBB1),
    onPrimaryContainer = Color(0xFF33200C),
    secondary = Color(0xFFB7D3E7),
    onSecondary = Color(0xFF151B2D),
    secondaryContainer = Color(0xFF2D4659),
    onSecondaryContainer = Color(0xFFF6FAFE),
    tertiary = Color(0xFFB7D3E7),
    tertiaryContainer = Color(0xFFD9E9F1),
    onTertiaryContainer = Color(0xFF151B2D),
    background = Color(0xFF20263D),
    onBackground = Color(0xFFF6FAFE),
    surface = Color(0xFF20263D),
    onSurface = Color(0xFFF6FAFE),
    onSurfaceVariant = Color(0xFFC0D2E0),
    surfaceVariant = Color(0xFF2D4659),
    surfaceContainerLowest = Color(0xFF151B2D),
    surfaceContainerLow = Color(0xFF29364C),
    surfaceContainer = Color(0xFF2D4659),
    surfaceContainerHigh = Color(0xFF354F64),
    surfaceContainerHighest = Color(0xFF39556B),
    outline = Color(0xFFA8BECD),
    outlineVariant = Color(0xFF698396),
)

@Composable
internal fun PalePanel(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = light.copy(surface = goHootIce), content = content)
}

internal val panelShape = RoundedCornerShape(24.dp)
internal val pill = RoundedCornerShape(50)
internal val tileShape = RoundedCornerShape(20.dp)

@Composable
internal fun useDarkTheme(setting: String) = when (setting) {
    "Light" -> false
    "Dark" -> true
    else -> isSystemInDarkTheme()
}

@Composable
internal fun windowWidth() = with(LocalDensity.current) { LocalWindowInfo.current.containerSize.width.toDp() }

@Composable
internal fun landscapeWindow(): Boolean {
    val size = LocalWindowInfo.current.containerSize
    return size.width > size.height
}

@Composable
internal fun GoHootTheme(isDark: Boolean, wallpaper: Boolean, content: @Composable () -> Unit) {
    val context = LocalContext.current
    val colors = if (wallpaper && Build.VERSION.SDK_INT >= 31) {
        if (isDark) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
    } else if (isDark) dark else light
    val base = Typography()
    val typography = base.copy(
        displayMedium = TextStyle(fontFamily = FontFamily.SansSerif, fontWeight = FontWeight.Black,
            fontSize = 46.sp, lineHeight = 50.sp, letterSpacing = (-1.5).sp),
        headlineLarge = TextStyle(fontFamily = FontFamily.SansSerif, fontWeight = FontWeight.Black,
            fontSize = 36.sp, lineHeight = 41.sp, letterSpacing = (-0.9).sp),
        headlineMedium = TextStyle(fontFamily = FontFamily.SansSerif, fontWeight = FontWeight.ExtraBold,
            fontSize = 30.sp, lineHeight = 35.sp, letterSpacing = (-0.55).sp),
        headlineSmall = base.headlineSmall.copy(fontWeight = FontWeight.Bold),
        titleLarge = base.titleLarge.copy(fontWeight = FontWeight.Bold),
        titleMedium = base.titleMedium.copy(fontWeight = FontWeight.Bold),
        labelLarge = base.labelLarge.copy(fontWeight = FontWeight.Bold),
    )
    MaterialTheme(colorScheme = colors, typography = typography,
        shapes = Shapes(medium = RoundedCornerShape(16.dp), large = tileShape, extraLarge = panelShape),
        content = content)
}
