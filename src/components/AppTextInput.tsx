import { TextInput, View, type TextInputProps } from 'react-native';
import { AppText } from './AppText';
import { ErrorMessage } from './ErrorMessage';
import { colors, radius, spacing } from '../theme/theme';

interface AppTextInputProps extends TextInputProps {
  label: string;
  error?: string;
}

export function AppTextInput({
  label,
  error,
  multiline = false,
  accessibilityLabel,
  style,
  ...inputProps
}: AppTextInputProps) {
  return (
    <View style={{ marginBottom: spacing.md }}>
      <AppText variant="label" style={{ marginBottom: spacing.sm }}>
        {label}
      </AppText>
      <TextInput
        {...inputProps}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={error ? `Erreur : ${error}` : undefined}
        allowFontScaling
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
            borderRadius: radius.sm,
            borderWidth: 1,
            color: colors.text,
            fontSize: 16,
            minHeight: multiline ? 132 : 52,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.md,
          },
          style,
        ]}
      />
      <ErrorMessage message={error} />
    </View>
  );
}
