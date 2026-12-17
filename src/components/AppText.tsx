import type { ReactNode } from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { colors } from '../theme/theme';

export type AppTextVariant = 'title' | 'subtitle' | 'body' | 'label' | 'caption';

interface AppTextProps extends TextProps {
  children: ReactNode;
  variant?: AppTextVariant;
}

const variantStyles: Record<AppTextVariant, TextStyle> = {
  title: { color: colors.text, fontSize: 28, fontWeight: '700', lineHeight: 36 },
  subtitle: { color: colors.text, fontSize: 20, fontWeight: '700', lineHeight: 28 },
  body: { color: colors.text, fontSize: 16, lineHeight: 24 },
  label: { color: colors.text, fontSize: 15, fontWeight: '600', lineHeight: 22 },
  caption: { color: colors.muted, fontSize: 13, lineHeight: 19 },
};

export function AppText({
  children,
  variant = 'body',
  style,
  ...textProps
}: AppTextProps) {
  return (
    <Text
      allowFontScaling
      {...textProps}
      style={[variantStyles[variant], style]}
    >
      {children}
    </Text>
  );
}
