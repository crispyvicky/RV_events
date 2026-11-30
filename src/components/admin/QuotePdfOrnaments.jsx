import { Circle, G, Line, Path, Rect, Svg, View } from "@react-pdf/renderer";

/** Corner floral cluster — wedding / botanical */
export function FloralCorner({ theme, x = 0, y = 0, flipX = false, flipY = false, size = 90 }) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ position: "absolute", left: x, top: y }}
    >
      <G transform={`translate(50 50) scale(${sx} ${sy}) translate(-50 -50)`}>
        <Path
          d="M12 78 C22 58, 38 48, 55 42 C42 52, 34 66, 32 82 Z"
          fill={theme.leaf}
          opacity={0.55}
        />
        <Path
          d="M20 70 C35 55, 52 42, 72 36 C58 48, 48 62, 44 78 Z"
          fill={theme.brandSoft}
          opacity={0.7}
        />
        <Path
          d="M28 62 C40 40, 58 28, 82 22 C68 36, 56 52, 52 72 Z"
          stroke={theme.accent}
          strokeWidth={1.2}
          fill="none"
        />
        <Circle cx="38" cy="48" r="7" fill={theme.blush} opacity={0.85} />
        <Circle cx="52" cy="36" r="5.5" fill={theme.navy} opacity={0.75} />
        <Circle cx="28" cy="56" r="4" fill={theme.accent} opacity={0.65} />
        <Path
          d="M18 85 C30 72, 48 66, 70 62"
          stroke={theme.leaf}
          strokeWidth={1}
          fill="none"
          opacity={0.6}
        />
      </G>
    </Svg>
  );
}

/** Art-deco corner — corporate / conference */
export function DecoCorner({ theme, x = 0, y = 0, flipX = false, flipY = false, size = 80 }) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      style={{ position: "absolute", left: x, top: y }}
    >
      <G transform={`translate(40 40) scale(${sx} ${sy}) translate(-40 -40)`}>
        <Path d="M8 8 L40 8 L8 40 Z" fill={theme.accent} opacity={0.35} />
        <Path d="M8 8 L28 8 L8 28 Z" fill={theme.brandSoft} opacity={0.55} />
        <Line x1="8" y1="48" x2="48" y2="8" stroke={theme.accent} strokeWidth={1.2} />
        <Line x1="8" y1="58" x2="58" y2="8" stroke={theme.accent} strokeWidth={0.8} opacity={0.6} />
        <Line x1="8" y1="18" x2="18" y2="8" stroke={theme.navy} strokeWidth={1.5} />
        <Rect x="8" y="8" width="10" height="10" fill="none" stroke={theme.accent} strokeWidth={1} />
      </G>
    </Svg>
  );
}

/** Festive dots — social / birthday */
export function FestiveCorner({ theme, x = 0, y = 0, flipX = false, flipY = false, size = 70 }) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 70 70"
      style={{ position: "absolute", left: x, top: y }}
    >
      <G transform={`translate(35 35) scale(${sx} ${sy}) translate(-35 -35)`}>
        <Circle cx="14" cy="14" r="6" fill={theme.blush} opacity={0.7} />
        <Circle cx="30" cy="12" r="4" fill={theme.accent} opacity={0.55} />
        <Circle cx="12" cy="30" r="3.5" fill={theme.navy} opacity={0.45} />
        <Path
          d="M10 45 Q28 20 50 12"
          stroke={theme.accent}
          strokeWidth={1.2}
          fill="none"
          opacity={0.5}
        />
        <Circle cx="42" cy="22" r="3" fill={theme.brandSoft} />
      </G>
    </Svg>
  );
}

/** Modern angle — product launch */
export function ModernCorner({ theme, x = 0, y = 0, flipX = false, flipY = false, size = 70 }) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 70 70"
      style={{ position: "absolute", left: x, top: y }}
    >
      <G transform={`translate(35 35) scale(${sx} ${sy}) translate(-35 -35)`}>
        <Path d="M0 0 L55 0 L0 55 Z" fill={theme.ink} opacity={0.08} />
        <Line x1="0" y1="0" x2="48" y2="0" stroke={theme.ink} strokeWidth={2} />
        <Line x1="0" y1="0" x2="0" y2="48" stroke={theme.ink} strokeWidth={2} />
        <Line x1="0" y1="12" x2="28" y2="12" stroke={theme.ink} strokeWidth={1} opacity={0.4} />
      </G>
    </Svg>
  );
}

export function ThemeCorners({ theme }) {
  const Ornament =
    theme.ornament === "floral" || theme.ornament === "botanical" || theme.ornament === "editorial"
      ? FloralCorner
      : theme.ornament === "deco"
        ? DecoCorner
        : theme.ornament === "festive"
          ? FestiveCorner
          : theme.ornament === "modern"
            ? ModernCorner
            : FloralCorner;

  return (
    <>
      <Ornament theme={theme} x={8} y={8} size={88} />
      <Ornament theme={theme} x={499} y={8} size={88} flipX />
      <Ornament theme={theme} x={8} y={745} size={88} flipY />
      <Ornament theme={theme} x={499} y={745} size={88} flipX flipY />
    </>
  );
}

export function LeafDivider({ theme, width = 220 }) {
  return (
    <Svg width={width} height={14} viewBox={`0 0 ${width} 14`}>
      <Line x1="0" y1="7" x2={width / 2 - 12} y2="7" stroke={theme.accent} strokeWidth={1} />
      <Path
        d={`M${width / 2 - 8} 7 L${width / 2} 2 L${width / 2 + 8} 7 L${width / 2} 12 Z`}
        fill={theme.accent}
      />
      <Line x1={width / 2 + 12} y1="7" x2={width} y2="7" stroke={theme.accent} strokeWidth={1} />
    </Svg>
  );
}

export function DoubleFrame({ theme, children, style }) {
  return (
    <View
      style={[
        {
          borderWidth: 1.5,
          borderColor: theme.cardBorder,
          padding: 2,
          backgroundColor: theme.cardBg,
        },
        style,
      ]}
    >
      <View
        style={{
          borderWidth: 0.75,
          borderColor: theme.brandSoft,
          padding: 12,
        }}
      >
        {children}
      </View>
    </View>
  );
}
