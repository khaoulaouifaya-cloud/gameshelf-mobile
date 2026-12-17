import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import type { GameItem } from '../types/game';
import { AppButton } from '../components/AppButton';
import { AppText } from '../components/AppText';
import { AppTextInput } from '../components/AppTextInput';
import { EmptyState } from '../components/EmptyState';
import { GameCard } from '../components/GameCard';
import { Screen } from '../components/Screen';
import { colors, spacing } from '../theme/theme';

interface CollectionScreenProps {
  games: GameItem[];
  onAddGame: () => void;
  onOpenGame: (game: GameItem) => void;
  onRestoreExamples: () => void;
}

function ItemSeparatorComponent() {
  return <View style={{ height: spacing.md }} />;
}

export function CollectionScreen({
  games,
  onAddGame,
  onOpenGame,
  onRestoreExamples,
}: CollectionScreenProps) {
  const [search, setSearch] = useState('');
  const filteredGames = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('fr');
    if (!query) {
      return games;
    }

    return games.filter(
      (game) =>
        game.title.toLocaleLowerCase('fr').includes(query) ||
        game.genre.toLocaleLowerCase('fr').includes(query),
    );
  }, [games, search]);

  return (
    <Screen>
      <View style={{ flex: 1, paddingHorizontal: spacing.md, paddingTop: spacing.md }}>
        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: spacing.md,
            justifyContent: 'space-between',
            marginBottom: spacing.md,
          }}
        >
          <View style={{ flex: 1, minWidth: 180 }}>
            <AppText variant="title">GameShelf</AppText>
            <AppText variant="caption">
              {games.length} {games.length === 1 ? 'jeu' : 'jeux'} dans votre collection
            </AppText>
          </View>
          <AppButton
            accessibilityLabel="Ajouter un jeu à la collection"
            onPress={onAddGame}
          >
            Ajouter
          </AppButton>
        </View>

        <AppTextInput
          accessibilityLabel="Rechercher par titre ou genre"
          autoCapitalize="none"
          onChangeText={setSearch}
          placeholder="Rechercher un jeu ou un genre"
          returnKeyType="search"
          value={search}
          style={{ minHeight: 48 }}
          label="Rechercher"
        />

        <AppText variant="caption" style={{ marginBottom: spacing.sm }}>
          {games.length === 0
            ? 'Aucun jeu enregistré'
            : `${filteredGames.length} résultat${filteredGames.length === 1 ? '' : 's'}`}
        </AppText>
        <FlatList
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: spacing.xl,
          }}
          data={filteredGames}
          ItemSeparatorComponent={ItemSeparatorComponent}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            games.length === 0 ? (
              <EmptyState
                onAddGame={onAddGame}
                onRestoreExamples={onRestoreExamples}
              />
            ) : (
              <View style={{ alignItems: 'center', padding: spacing.xl }}>
                <AppText style={{ color: colors.muted, textAlign: 'center' }}>
                  Aucun jeu ne correspond à « {search} ».
                </AppText>
              </View>
            )
          }
          renderItem={({ item }) => (
            <GameCard game={item} onPress={() => onOpenGame(item)} />
          )}
        />
      </View>
    </Screen>
  );
}
