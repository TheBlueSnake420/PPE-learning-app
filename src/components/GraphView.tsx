import { useId } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, G, Line, Polygon, Polyline, Rect, Text as SvgText, type TextProps } from 'react-native-svg';

import type { BarGraph, Graph, GraphAxis, GraphColor, GraphElement, GraphPoint, LabelSide, PlotGraph } from '@/content';
import { colors, font, radius, space } from '@/theme';

/**
 * Draws a Graph from the content (see Graph in content/types.ts). The drawing
 * uses a fixed internal width and scales to the screen, so it needs no layout
 * measurement and renders the same in the pre-rendered web pages.
 */

const W = 360;
const PAD = { left: 48, right: 16, top: 28, bottom: 42 };
const SAMPLES = 80;
/** Svg text defaults to a serif font on the web; use the system sans-serif there. */
const FONT = Platform.OS === 'web' ? 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' : undefined;

/** Line and text colours (darker shades, readable on white). */
const STROKE: Record<GraphColor, string> = {
  blue: colors.blueDark,
  red: colors.redDark,
  green: colors.greenDark,
  orange: '#E07F00',
  purple: '#8E44D9',
  gold: colors.goldDark,
  gray: colors.muted,
};

/** Fill colours for shaded areas and bars. */
const FILL: Record<GraphColor, string> = {
  blue: colors.blue,
  red: colors.red,
  green: colors.green,
  orange: colors.orange,
  purple: colors.purple,
  gold: colors.gold,
  gray: colors.faint,
};

/** `hideCaption`: while a question is open, since a caption explains what the graph shows. */
export function GraphView({ graph, hideCaption = false }: { graph: Graph; hideCaption?: boolean }) {
  const caption = hideCaption ? undefined : graph.caption;
  return (
    <View style={styles.wrap} accessible accessibilityRole="image" accessibilityLabel={describe(graph, caption)}>
      {graph.title ? <Text style={styles.title}>{graph.title}</Text> : null}
      {graph.type === 'bars' ? <Bars graph={graph} /> : <Plot graph={graph} />}
      {graph.type === 'bars' && graph.series.length > 1 ? (
        <View style={styles.legend}>
          {graph.series.map((s, i) => (
            <View key={s.label} style={styles.legendItem}>
              <View style={[styles.swatch, { backgroundColor: FILL[seriesColor(s.color, i)] }]} />
              <Text style={styles.legendText}>{s.label}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </View>
  );
}

function describe(graph: Graph, caption: string | undefined): string {
  const parts = [graph.title ?? 'Graph'];
  if (graph.type === 'plot') parts.push(`${graph.y.label} against ${graph.x.label}`);
  if (caption) parts.push(caption);
  return parts.join('. ');
}

const SERIES_COLORS: GraphColor[] = ['blue', 'orange', 'green', 'purple', 'red', 'gold'];
function seriesColor(color: GraphColor | undefined, i: number): GraphColor {
  return color ?? SERIES_COLORS[i % SERIES_COLORS.length];
}

/** "40,000", "2.35", "0.5": thousands separators, at most two decimals. */
export function formatTick(value: number, axis: Pick<GraphAxis, 'prefix' | 'suffix' | 'years'>): string {
  const rounded = Math.round(value * 100) / 100;
  const text = Math.abs(rounded) >= 1000 && !axis.years ? rounded.toLocaleString('en-GB') : String(rounded);
  const sign = text.startsWith('-') ? '−' : '';
  return `${sign}${axis.prefix ?? ''}${text.replace('-', '')}${axis.suffix ?? ''}`;
}

/** Text offset and anchor for a label on a given side of its point. */
function labelOffset(side: LabelSide): { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' } {
  switch (side) {
    case 'above':
      return { dx: 0, dy: -9, anchor: 'middle' };
    case 'below':
      return { dx: 0, dy: 16, anchor: 'middle' };
    case 'left':
      return { dx: -8, dy: 4, anchor: 'end' };
    case 'right':
      return { dx: 8, dy: 4, anchor: 'start' };
    case 'above-left':
      return { dx: -6, dy: -7, anchor: 'end' };
    case 'above-right':
      return { dx: 6, dy: -7, anchor: 'start' };
    case 'below-left':
      return { dx: -6, dy: 15, anchor: 'end' };
    case 'below-right':
      return { dx: 6, dy: 15, anchor: 'start' };
  }
}

function elementColor(el: GraphElement): GraphColor {
  return el.color ?? (el.kind === 'text' ? 'gray' : 'blue');
}

/** Text with a white outline behind it, so it stays readable where it crosses a line. */
function HaloText({ text, fill, ...at }: { text: string; fill: string } & Pick<TextProps, 'x' | 'y' | 'textAnchor' | 'fontSize' | 'fontWeight'>) {
  return (
    <G>
      <SvgText fontFamily={FONT} {...at} fill="#FFFFFF" stroke="#FFFFFF" strokeWidth={3.5} strokeLinejoin="round">
        {text}
      </SvgText>
      <SvgText fontFamily={FONT} {...at} fill={fill}>
        {text}
      </SvgText>
    </G>
  );
}

function Plot({ graph }: { graph: PlotGraph }) {
  const clipId = `clip${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const H = Math.round(W * (graph.aspect ?? 0.75));
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const xMin = graph.x.min ?? 0;
  const yMin = graph.y.min ?? 0;
  const sx = (x: number) => PAD.left + ((x - xMin) / (graph.x.max - xMin)) * plotW;
  const sy = (y: number) => PAD.top + plotH - ((y - yMin) / (graph.y.max - yMin)) * plotH;
  const pts = (points: GraphPoint[]) => points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ');
  const bottom = PAD.top + plotH;

  const label = (text: string, [x, y]: GraphPoint, side: LabelSide, color: GraphColor, key: string) => {
    const o = labelOffset(side);
    const at = { x: sx(x) + o.dx, y: sy(y) + o.dy, textAnchor: o.anchor, fontSize: 11.5, fontWeight: '700' } as const;
    return <HaloText key={key} {...at} fill={STROKE[color]} text={text} />;
  };

  const draw = (el: GraphElement, i: number) => {
    const color = elementColor(el);
    switch (el.kind) {
      case 'line':
      case 'curve': {
        const points: GraphPoint[] =
          el.kind === 'line'
            ? el.points
            : Array.from({ length: SAMPLES + 1 }, (_, k) => {
                const x = el.from + ((el.to - el.from) * k) / SAMPLES;
                return [x, el.f(x)] as GraphPoint;
              }).filter(([, y]) => Number.isFinite(y));
        return (
          <Polyline
            key={i}
            points={pts(points)}
            fill="none"
            stroke={STROKE[color]}
            strokeWidth={2.5}
            strokeDasharray={el.dashed ? '6 4' : undefined}
            strokeLinejoin="round"
            strokeLinecap="round"
            clipPath={`url(#${clipId})`}
          />
        );
      }
      case 'area':
        return <Polygon key={i} points={pts(el.points)} fill={FILL[color]} fillOpacity={0.28} clipPath={`url(#${clipId})`} />;
      case 'point':
        return (
          <G key={i}>
            {el.guides ? (
              <>
                <Line x1={sx(el.at[0])} y1={sy(el.at[1])} x2={sx(el.at[0])} y2={bottom} stroke={colors.faint} strokeWidth={1.2} strokeDasharray="4 3" />
                <Line x1={sx(el.at[0])} y1={sy(el.at[1])} x2={PAD.left} y2={sy(el.at[1])} stroke={colors.faint} strokeWidth={1.2} strokeDasharray="4 3" />
              </>
            ) : null}
            <Circle cx={sx(el.at[0])} cy={sy(el.at[1])} r={4.8} fill={STROKE[color]} stroke="#FFFFFF" strokeWidth={1.5} />
          </G>
        );
      case 'text':
        return null;
      case 'arrow': {
        const [x1, y1, x2, y2] = [sx(el.from[0]), sy(el.from[1]), sx(el.to[0]), sy(el.to[1])];
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const head = (a: number) => `${(x2 - 9 * Math.cos(angle + a)).toFixed(1)},${(y2 - 9 * Math.sin(angle + a)).toFixed(1)}`;
        return (
          <G key={i}>
            <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={STROKE[color]} strokeWidth={2} />
            <Polygon points={`${x2.toFixed(1)},${y2.toFixed(1)} ${head(0.45)} ${head(-0.45)}`} fill={STROKE[color]} />
          </G>
        );
      }
    }
  };

  const drawLabel = (el: GraphElement, i: number) => {
    const color = elementColor(el);
    if (el.kind === 'text') {
      return <HaloText key={i} x={sx(el.at[0])} y={sy(el.at[1])} textAnchor="middle" fontSize={11} fontWeight="600" fill={STROKE[color]} text={el.text} />;
    }
    if (!el.label) return null;
    switch (el.kind) {
      case 'line':
      case 'curve': {
        const t = Math.min(1, Math.max(0, el.labelAt ?? 1));
        const x = el.kind === 'curve' ? el.from + (el.to - el.from) * t : 0;
        const at: GraphPoint | undefined = el.kind === 'curve' ? [x, el.f(x)] : alongLine(el.points, t);
        return at ? label(el.label, clampPoint(at, graph), el.labelSide ?? 'above', color, `l${i}`) : null;
      }
      case 'area': {
        const at = el.labelAt ?? centre(el.points);
        return (
          <SvgText fontFamily={FONT} key={i} x={sx(at[0])} y={sy(at[1]) + 4} textAnchor="middle" fontSize={12} fontWeight="800" fill={STROKE[color]}>
            {el.label}
          </SvgText>
        );
      }
      case 'point':
        return label(el.label, el.at, el.labelSide ?? 'above-right', color, `p${i}`);
      case 'arrow':
        return label(el.label, el.to, el.labelSide ?? 'right', color, `a${i}`);
    }
  };

  return (
    <View style={{ width: '100%', aspectRatio: W / H }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <Defs>
          <ClipPath id={clipId}>
            <Rect x={PAD.left} y={PAD.top - 2} width={plotW + 2} height={plotH + 2} />
          </ClipPath>
        </Defs>

        {/* Axes, ticks and axis labels */}
        <Line x1={PAD.left} y1={bottom} x2={PAD.left + plotW} y2={bottom} stroke={colors.text} strokeWidth={1.5} />
        <Line x1={PAD.left} y1={bottom} x2={PAD.left} y2={PAD.top} stroke={colors.text} strokeWidth={1.5} />
        {(graph.x.ticks ?? []).map((t) => (
          <G key={`xt${t}`}>
            <Line x1={sx(t)} y1={bottom} x2={sx(t)} y2={bottom + 4} stroke={colors.text} strokeWidth={1} />
            <SvgText fontFamily={FONT} x={sx(t)} y={bottom + 16} textAnchor="middle" fontSize={10.5} fill={colors.muted}>
              {formatTick(t, graph.x)}
            </SvgText>
          </G>
        ))}
        {(graph.y.ticks ?? []).map((t) => (
          <G key={`yt${t}`}>
            <Line x1={PAD.left - 4} y1={sy(t)} x2={PAD.left} y2={sy(t)} stroke={colors.text} strokeWidth={1} />
            <SvgText fontFamily={FONT} x={PAD.left - 7} y={sy(t) + 3.5} textAnchor="end" fontSize={10.5} fill={colors.muted}>
              {formatTick(t, graph.y)}
            </SvgText>
          </G>
        ))}
        <SvgText fontFamily={FONT} x={PAD.left + plotW / 2} y={H - 6} textAnchor="middle" fontSize={11.5} fontWeight="700" fill={colors.text}>
          {graph.x.label}
        </SvgText>
        <SvgText fontFamily={FONT} x={6} y={14} textAnchor="start" fontSize={11.5} fontWeight="700" fill={colors.text}>
          {graph.y.label}
        </SvgText>

        {/* Labels last, so no line runs over them. */}
        {graph.elements.map(draw)}
        {graph.elements.map(drawLabel)}
      </Svg>
    </View>
  );
}

/** The point a share t (0-1) of the way along a polyline, counting each segment equally. */
function alongLine(points: GraphPoint[], t: number): GraphPoint | undefined {
  if (points.length === 0) return undefined;
  if (points.length === 1 || t >= 1) return points[points.length - 1];
  const pos = t * (points.length - 1);
  const i = Math.floor(pos);
  const f = pos - i;
  const [a, b] = [points[i], points[i + 1]];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

/** Keeps a label anchor inside the plotted range (curves can run off the top). */
function clampPoint([x, y]: GraphPoint, graph: PlotGraph): GraphPoint {
  const yMin = graph.y.min ?? 0;
  return [x, Math.min(Math.max(y, yMin), graph.y.max)];
}

function centre(points: GraphPoint[]): GraphPoint {
  const n = points.length || 1;
  return [points.reduce((s, p) => s + p[0], 0) / n, points.reduce((s, p) => s + p[1], 0) / n];
}

function Bars({ graph }: { graph: BarGraph }) {
  const lines = Math.max(...graph.categories.map((c) => c.split('\n').length));
  const bottomPad = 14 + 13 * lines;
  const H = 250 + 13 * lines;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - bottomPad;
  const yMin = graph.y.min ?? 0;
  const sy = (y: number) => PAD.top + plotH - ((y - yMin) / (graph.y.max - yMin)) * plotH;
  const bottom = PAD.top + plotH;
  const groupW = plotW / graph.categories.length;
  const n = graph.series.length;
  const barW = Math.min(44, (groupW * 0.72) / n);

  return (
    <View style={{ width: '100%', aspectRatio: W / H }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <Line x1={PAD.left} y1={bottom} x2={PAD.left + plotW} y2={bottom} stroke={colors.text} strokeWidth={1.5} />
        <Line x1={PAD.left} y1={bottom} x2={PAD.left} y2={PAD.top} stroke={colors.text} strokeWidth={1.5} />
        {(graph.y.ticks ?? []).map((t) => (
          <G key={`yt${t}`}>
            <Line x1={PAD.left - 4} y1={sy(t)} x2={PAD.left + plotW} y2={sy(t)} stroke={colors.border} strokeWidth={1} />
            <SvgText fontFamily={FONT} x={PAD.left - 7} y={sy(t) + 3.5} textAnchor="end" fontSize={10.5} fill={colors.muted}>
              {formatTick(t, graph.y)}
            </SvgText>
          </G>
        ))}
        <SvgText fontFamily={FONT} x={6} y={14} textAnchor="start" fontSize={11.5} fontWeight="700" fill={colors.text}>
          {graph.y.label}
        </SvgText>
        {graph.categories.map((cat, ci) => {
          const groupX = PAD.left + groupW * ci + (groupW - barW * n) / 2;
          return (
            <G key={cat}>
              {graph.series.map((s, si) => {
                const v = s.values[ci];
                const top = sy(Math.max(v, yMin));
                const color = seriesColor(s.color, si);
                return (
                  <G key={s.label}>
                    <Rect x={groupX + barW * si} y={top} width={barW - 3} height={Math.max(0, bottom - top)} rx={3} fill={FILL[color]} />
                    <HaloText
                      x={groupX + barW * si + (barW - 3) / 2}
                      y={top - 4}
                      textAnchor="middle"
                      fontSize={10}
                      fontWeight="700"
                      fill={STROKE[color]}
                      text={formatTick(v, graph.y)}
                    />
                  </G>
                );
              })}
              {cat.split('\n').map((line, li) => (
                <SvgText fontFamily={FONT}
                  key={line}
                  x={PAD.left + groupW * ci + groupW / 2}
                  y={bottom + 15 + 13 * li}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight="600"
                  fill={colors.text}
                >
                  {line}
                </SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
    maxWidth: 520,
    width: '100%',
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: space.sm,
    paddingHorizontal: space.xs,
    backgroundColor: '#FFFFFF',
    gap: space.xs,
  },
  title: { fontSize: font.body, fontWeight: '800', color: colors.text, paddingHorizontal: space.sm },
  caption: { fontSize: font.small, color: colors.muted, lineHeight: 18, paddingHorizontal: space.sm },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md, paddingHorizontal: space.sm },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  legendText: { fontSize: font.small, color: colors.text, fontWeight: '600' },
});
