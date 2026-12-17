import { Pressable, View } from 'react-native';
import type { GameItem } from '../types/game';
import { AppText } from './AppText';
import { colors, radius, spacing } from '../theme/theme';

interface GameCardProps {
  game: GameItem;
  onPress: () => void;
}

export function GameCard({ game, onPress }: GameCardProps) {
  return (
    <Pressable
      accessibilityLabel={`${game.title}, note ${game.rating} sur 20, ${game.genre}, ${
        game.completed ? 'terminé' : 'en cours'
      }`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderRadius: radius.md,
        borderWidth: 1,
        opacity: pressed ? 0.8 : 1,
        padding: spacing.md,
      })}
    >
      <View style={{ alignItems: 'flex-start', flexDirection: 'row', gap: spacing.sm }}>
        <AppText variant="subtitle" style={{ flex: 1 }}>
          {game.title}
        </AppText>
        <View
          style={{
            alignItems: 'center',
            backgroundColor: colors.primary,
            borderRadius: radius.sm,
            minWidth: 58,
            paddingHorizontal: spacing.sm,
            paddingVertical: spacing.xs,
          }}
        >
          <AppText
            variant="label"
            style={{ color: colors.white, textAlign: 'center' }}
          >
            {game.rating}/20
          </AppText>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: spacing.sm,
          marginTop: spacing.md,
        }}
      >
        <View
          style={{
            backgroundColor: colors.primarySoft,
            borderRadius: radius.pill,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.xs,
          }}
        >
          <AppText variant="caption" style={{ color: colors.primary }}>
            {game.genre}
          </AppText>
        </View>
        <View
          style={{
            backgroundColor: game.completed ? colors.successSoft : colors.background,
            borderRadius: radius.pill,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.xs,
          }}
        >
          <AppText
            variant="caption"
            style={{ color: game.completed ? colors.success : colors.muted }}
          >
            {game.completed ? 'Terminé' : 'En cours'}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}
