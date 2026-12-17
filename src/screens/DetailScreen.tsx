import { Alert, ScrollView, View } from 'react-native';
import type { GameItem } from '../types/game';
import { AppButton } from '../components/AppButton';
import { AppText } from '../components/AppText';
import { Screen } from '../components/Screen';
import { colors, radius, spacing } from '../theme/theme';

interface DetailScreenProps {
  game: GameItem;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function DetailScreen({
  game,
  onBack,
  onEdit,
  onDelete,
}: DetailScreenProps) {
  const confirmDelete = () => {
    Alert.alert(
      'Supprimer ce jeu ?',
      `« ${game.title} » sera retiré de votre collection.`,
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: onDelete },
      ],
      { cancelable: true },
    );
  };

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: spacing.md,
          paddingBottom: spacing.xl,
        }}
      >
        <AppButton
          accessibilityLabel="Retour à la collection"
          onPress={onBack}
          variant="secondary"
          style={{ alignSelf: 'flex-start', marginBottom: spacing.lg }}
        >
          Retour
        </AppButton>
        <AppText variant="title" style={{ marginBottom: spacing.md }}>
          {game.title}
        </AppText>

        <View
          style={{
            alignSelf: 'flex-start',
            backgroundColor: colors.primary,
            borderRadius: radius.sm,
            marginBottom: spacing.lg,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
          }}
        >
          <AppText variant="label" style={{ color: colors.white }}>
            Note : {game.rating}/20
          </AppText>
        </View>

        <AppText variant="label" style={{ marginBottom: spacing.xs }}>
          Genre
        </AppText>
        <AppText style={{ marginBottom: spacing.lg }}>{game.genre}</AppText>

        <AppText variant="label" style={{ marginBottom: spacing.xs }}>
          Statut
        </AppText>
        <AppText style={{ marginBottom: spacing.lg }}>
          {game.completed ? 'Terminé' : 'En cours'}
        </AppText>

        <AppText variant="label" style={{ marginBottom: spacing.xs }}>
          Notes personnelles
        </AppText>
        <AppText style={{ marginBottom: spacing.xl }}>{game.notes}</AppText>

        <View style={{ gap: spacing.sm, marginTop: 'auto' }}>
          <AppButton
            accessibilityLabel={`Modifier ${game.title}`}
            onPress={onEdit}
          >
            Modifier
          </AppButton>
          <AppButton
            accessibilityLabel={`Supprimer ${game.title}`}
            onPress={confirmDelete}
            variant="danger"
          >
            Supprimer
          </AppButton>
        </View>
      </ScrollView>
    </Screen>
  );
}
