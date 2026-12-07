import { Text } from 'react-native';

import { useTheme } from '@/src/hooks/useTheme';

const VARIANT_COLOR_KEY = {
  hero: 'text',
  title: 'text',
  subtitle: 'text',
  section: 'text',
  body: 'text',
  bodyMedium: 'text',
  caption: 'textSecondary',
  label: 'textMuted',
  metric: 'text',
};

export function AppText({
  variant = 'body',
  color,
  style,
  children,
  ...rest
}) {
  const { colors, tokens } = useTheme();
  const variantStyle = tokens.typography[variant] || tokens.typography.body;
  const defaultColorKey = VARIANT_COLOR_KEY[variant] || 'text';
  const resolvedColor = color ?? colors[defaultColorKey];

  return (
    <Text style={[variantStyle, { color: resolvedColor }, style]} {...rest}>
      {children}
    </Text>
  );
}

export default AppText;
