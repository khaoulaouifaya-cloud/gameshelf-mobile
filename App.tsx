import { useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CollectionScreen } from './src/screens/CollectionScreen';
import { DetailScreen } from './src/screens/DetailScreen';
import { GameFormScreen } from './src/screens/GameFormScreen';
import { INITIAL_GAMES } from './src/data/sampleGames';
import type { GameItem } from './src/types/game';

type AppScreen = 'collection' | 'detail' | 'form';

export default function App() {
  const [games, setGames] = useState<GameItem[]>(() => [...INITIAL_GAMES]);
  const [activeScreen, setActiveScreen] = useState<AppScreen>('collection');
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);

  const openGame = (game: GameItem) => {
    setSelectedGame(game);
    setActiveScreen('detail');
  };

  const startCreation = () => {
    setSelectedGame(null);
    setActiveScreen('form');
  };

  const startEditing = () => {
    if (selectedGame) {
      setActiveScreen('form');
    }
  };

  const saveGame = (savedGame: GameItem) => {
    setGames((currentGames) => {
      const alreadyExists = currentGames.some((game) => game.id === savedGame.id);
      return alreadyExists
        ? currentGames.map((game) => (game.id === savedGame.id ? savedGame : game))
        : [savedGame, ...currentGames];
    });

    if (selectedGame) {
      setSelectedGame(savedGame);
      setActiveScreen('detail');
    } else {
      setActiveScreen('collection');
    }
  };

  const deleteGame = () => {
    if (!selectedGame) {
      return;
    }

    setGames((currentGames) =>
      currentGames.filter((game) => game.id !== selectedGame.id),
    );
    setSelectedGame(null);
    setActiveScreen('collection');
  };

  const restoreExamples = () => {
    setGames([...INITIAL_GAMES]);
  };

  const returnFromForm = () => {
    setActiveScreen(selectedGame ? 'detail' : 'collection');
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {activeScreen === 'collection' && (
        <CollectionScreen
          games={games}
          onAddGame={startCreation}
          onOpenGame={openGame}
          onRestoreExamples={restoreExamples}
        />
      )}
      {activeScreen === 'detail' && selectedGame && (
        <DetailScreen
          game={selectedGame}
          onBack={() => setActiveScreen('collection')}
          onDelete={deleteGame}
          onEdit={startEditing}
        />
      )}
      {activeScreen === 'form' && (
        <GameFormScreen
          game={selectedGame}
          onBack={returnFromForm}
          onSave={saveGame}
        />
      )}
    </SafeAreaProvider>
  );
}
