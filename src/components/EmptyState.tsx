import { View } from 'react-native';
import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { spacing } from '../theme/theme';

interface EmptyStateProps {
  onAddGame: () => void;
  onRestoreExamples: () => void;
}

export function EmptyState({ onAddGame, onRestoreExamples }: EmptyStateProps) {
  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xxl,
      }}
    >
      <AppText variant="subtitle" style={{ marginBottom: spacing.sm, textAlign: 'center' }}>
        Votre collection est vide
      </AppText>
      <AppText style={{ marginBottom: spacing.lg, textAlign: 'center' }}>
        Ajoutez votre premier jeu ou restaurez les exemples pour commencer.
      </AppText>
      <AppButton
        accessibilityLabel="Ajouter un jeu"
        onPress={onAddGame}
        style={{ alignSelf: 'stretch', marginBottom: spacing.sm }}
      >
        Ajouter un jeu
      </AppButton>
      <AppButton
        accessibilityLabel="Restaurer les jeux d’exemple"
        onPress={onRestoreExamples}
        variant="secondary"
        style={{ alignSelf: 'stretch' }}
      >
        Restaurer les exemples
      </AppButton>
    </View>
  );
}
