import type { ReactNode } from 'react';
import { Pressable, type PressableProps, type ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors, radius, spacing } from '../theme/theme';

export type AppButtonVariant = 'primary' | 'secondary' | 'danger';

interface AppButtonProps {
  children: ReactNode;
  onPress: () => void;
  variant?: AppButtonVariant;
  accessibilityLabel: string;
  disabled?: boolean;
  style?: ViewStyle;
}

const variantStyles: Record<AppButtonVariant, ViewStyle> = {
  primary: { backgroundColor: colors.primary, borderColor: colors.primary },
  secondary: { backgroundColor: colors.surface, borderColor: colors.border },
  danger: { backgroundColor: colors.danger, borderColor: colors.danger },
};

export function AppButton({
  children,
  onPress,
  variant = 'primary',
  accessibilityLabel,
  disabled = false,
  style,
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        {
          alignItems: 'center',
          borderRadius: radius.md,
          borderWidth: 1,
          justifyContent: 'center',
          minHeight: 48,
          opacity: disabled ? 0.55 : pressed ? 0.78 : 1,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        },
        variantStyles[variant],
        style,
      ]}
      hitSlop={4}
    >
      <AppText
        variant="label"
        style={{ color: variant === 'secondary' ? colors.text : colors.white }}
      >
        {children}
      </AppText>
    </Pressable>
  );
}
