import { View } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '../theme/theme';

interface ErrorMessageProps {
  message?: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: spacing.xs }}
    >
      <AppText
        accessibilityLabel={`Avertissement : ${message}`}
        style={{ color: colors.danger, marginRight: spacing.xs }}
      >
        ⚠
      </AppText>
      <AppText style={{ color: colors.danger, flex: 1 }}>{message}</AppText>
    </View>
  );
}
