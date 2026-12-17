import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { GAME_GENRES } from '../data/sampleGames';
import type { GameGenre } from '../types/game';
import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { ErrorMessage } from './ErrorMessage';
import { colors, radius, spacing } from '../theme/theme';

interface CategoryPickerModalProps {
  value: GameGenre | '';
  onChange: (genre: GameGenre) => void;
  error?: string;
}

export function CategoryPickerModal({
  value,
  onChange,
  error,
}: CategoryPickerModalProps) {
  const [visible, setVisible] = useState(false);
  const [tempSelection, setTempSelection] = useState<GameGenre | ''>(value);

  useEffect(() => {
    if (visible) {
      setTempSelection(value);
    }
  }, [visible, value]);

  const closeWithoutSaving = () => {
    setVisible(false);
  };

  const confirmSelection = () => {
    if (tempSelection) {
      onChange(tempSelection);
      setVisible(false);
    }
  };

  return (
    <>
      <View style={{ marginBottom: spacing.md }}>
        <AppText variant="label" style={{ marginBottom: spacing.sm }}>
          Genre
        </AppText>
        <Pressable
          accessibilityLabel={`Choisir un genre. Valeur actuelle : ${value || 'aucune'}`}
          accessibilityRole="button"
          onPress={() => setVisible(true)}
          style={({ pressed }) => ({
            alignItems: 'center',
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
            borderRadius: radius.sm,
            borderWidth: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            minHeight: 52,
            opacity: pressed ? 0.8 : 1,
            paddingHorizontal: spacing.md,
          })}
        >
          <AppText style={{ color: value ? colors.text : colors.muted, flex: 1 }}>
            {value || 'Sélectionner un genre'}
          </AppText>
          <AppText accessibilityElementsHidden importantForAccessibility="no">
            ▾
          </AppText>
        </Pressable>
        <ErrorMessage message={error} />
      </View>

      <Modal
        animationType="slide"
        onRequestClose={closeWithoutSaving}
        transparent
        visible={visible}
      >
        <View
          style={{
            backgroundColor: colors.overlay,
            flex: 1,
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: radius.lg,
              borderTopRightRadius: radius.lg,
              maxHeight: '85%',
              padding: spacing.lg,
            }}
          >
            <AppText variant="subtitle" style={{ marginBottom: spacing.md }}>
              Choisir un genre
            </AppText>
            <ScrollView
              contentContainerStyle={{ paddingBottom: spacing.md }}
              keyboardShouldPersistTaps="handled"
            >
              {GAME_GENRES.map((genre) => {
                const selected = tempSelection === genre;
                return (
                  <Pressable
                    accessibilityLabel={genre}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    key={genre}
                    onPress={() => setTempSelection(genre)}
                    style={({ pressed }) => ({
                      alignItems: 'center',
                      backgroundColor: selected ? colors.primarySoft : colors.surface,
                      borderColor: selected ? colors.primary : colors.border,
                      borderRadius: radius.sm,
                      borderWidth: 1,
                      flexDirection: 'row',
                      marginBottom: spacing.sm,
                      minHeight: 52,
                      opacity: pressed ? 0.75 : 1,
                      paddingHorizontal: spacing.md,
                    })}
                  >
                    <AppText style={{ flex: 1 }}>{genre}</AppText>
                    {selected && (
                      <AppText style={{ color: colors.primary }}>Sélectionné</AppText>
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <AppButton
                accessibilityLabel="Annuler le choix du genre"
                onPress={closeWithoutSaving}
                variant="secondary"
                style={{ flex: 1 }}
              >
                Annuler
              </AppButton>
              <AppButton
                accessibilityLabel="Confirmer le genre sélectionné"
                disabled={!tempSelection}
                onPress={confirmSelection}
                style={{ flex: 1 }}
              >
                Confirmer
              </AppButton>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}
