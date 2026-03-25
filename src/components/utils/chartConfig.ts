export const CHART_THEME = {
  colors: {
    primary: 'hsl(var(--primary))',
    grid: 'hsl(var(--border))',
    text: 'hsl(var(--muted-foreground))',
    tooltipBg: 'hsl(var(--card))',
    tooltipBorder: 'hsl(var(--border))',
    tooltipText: 'hsl(var(--card-foreground))',
  },
  // Blue-based color palette for police theme
  pieColors: ['hsl(215, 85%, 55%)', 'hsl(210, 90%, 60%)', 'hsl(200, 80%, 50%)', 'hsl(220, 70%, 60%)', 'hsl(205, 75%, 55%)']
};

export const chartTooltipStyle = {
  backgroundColor: CHART_THEME.colors.tooltipBg,
  borderColor: CHART_THEME.colors.tooltipBorder,
  color: CHART_THEME.colors.tooltipText,
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
};
