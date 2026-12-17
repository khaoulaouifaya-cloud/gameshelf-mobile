import { useMemo } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { ScrollView, Switch, View } from 'react-native';
import { GAME_GENRES } from '../data/sampleGames';
import type { GameFormValues, GameGenre, GameItem } from '../types/game';
import { AppButton } from '../components/AppButton';
import { AppText } from '../components/AppText';
import { AppTextInput } from '../components/AppTextInput';
import { CategoryPickerModal } from '../components/CategoryPickerModal';
import { ErrorMessage } from '../components/ErrorMessage';
import { Screen } from '../components/Screen';
import { colors, spacing } from '../theme/theme';

interface GameFormScreenProps {
  game: GameItem | null;
  onBack: () => void;
  onSave: (game: GameItem) => void;
}

const gameValidationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, 'Le titre doit contenir au moins 2 caractères.')
    .max(80, 'Le titre ne peut pas dépasser 80 caractères.')
    .required('Le titre est obligatoire.'),
  rating: Yup.string()
    .required('La note est obligatoire.')
    .matches(
      /^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/,
      'Saisissez un nombre valide, par exemple 18 ou 18,5.',
    )
    .test('rating-range', 'La note doit être comprise entre 0 et 20.', (value) => {
      if (!value || !/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)) {
        return true;
      }
      const rating = Number(value.replace(',', '.'));
      return Number.isFinite(rating) && rating >= 0 && rating <= 20;
    }),
  genre: Yup.mixed<GameGenre>()
    .oneOf(GAME_GENRES, 'Choisissez un genre dans la liste.')
    .required('Le genre est obligatoire.'),
  notes: Yup.string()
    .trim()
    .min(10, 'Les notes doivent contenir au moins 10 caractères.')
    .max(500, 'Les notes ne peuvent pas dépasser 500 caractères.')
    .required('Les notes sont obligatoires.'),
  completed: Yup.boolean().required(),
});

export function GameFormScreen({ game, onBack, onSave }: GameFormScreenProps) {
  const initialValues = useMemo<GameFormValues>(
    () => ({
      title: game?.title ?? '',
      rating: game ? String(game.rating) : '',
      genre: game?.genre ?? '',
      notes: game?.notes ?? '',
      completed: game?.completed ?? false,
    }),
    [game],
  );

  return (
    <Screen>
      <Formik<GameFormValues>
        enableReinitialize
        initialValues={initialValues}
        validationSchema={gameValidationSchema}
        onSubmit={(values) => {
          if (!values.genre) {
            return;
          }

          const rating = Number(values.rating.replace(',', '.'));
          onSave({
            id: game?.id ?? `game-${Date.now()}`,
            title: values.title.trim(),
            rating,
            genre: values.genre,
            notes: values.notes.trim(),
            completed: values.completed,
          });
        }}
      >
        {({
          errors,
          handleChange,
          handleSubmit,
          isSubmitting,
          setFieldValue,
          touched,
          values,
        }) => (
          <ScrollView
            contentContainerStyle={{
              padding: spacing.md,
              paddingBottom: spacing.xl,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <AppButton
              accessibilityLabel="Retour sans enregistrer"
              onPress={onBack}
              variant="secondary"
              style={{ alignSelf: 'flex-start', marginBottom: spacing.lg }}
            >
              Retour
            </AppButton>
            <AppText variant="title" style={{ marginBottom: spacing.lg }}>
              {game ? 'Modifier le jeu' : 'Ajouter un jeu'}
            </AppText>

            <AppTextInput
              autoCapitalize="sentences"
              autoCorrect
              error={touched.title ? errors.title : undefined}
              label="Titre"
              maxLength={80}
              onChangeText={handleChange('title')}
              placeholder="Ex. The Legend of Zelda"
              value={values.title}
            />
            <AppTextInput
              accessibilityLabel="Note sur 20"
              error={touched.rating ? errors.rating : undefined}
              keyboardType="numeric"
              label="Note sur 20"
              onChangeText={handleChange('rating')}
              placeholder="Ex. 18,5"
              value={values.rating}
            />

            <CategoryPickerModal
              error={touched.genre ? errors.genre : undefined}
              onChange={(genre) => {
                void setFieldValue('genre', genre);
              }}
              value={values.genre}
            />

            <AppTextInput
              autoCapitalize="sentences"
              autoCorrect
              error={touched.notes ? errors.notes : undefined}
              label="Notes personnelles"
              maxLength={500}
              multiline
              onChangeText={handleChange('notes')}
              placeholder="Qu’avez-vous pensé de ce jeu ?"
              value={values.notes}
            />

            <View
              style={{
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: spacing.xs,
                minHeight: 56,
              }}
            >
              <AppText variant="label" style={{ flex: 1, paddingRight: spacing.md }}>
                Jeu terminé
              </AppText>
              <Switch
                accessibilityLabel="Marquer le jeu comme terminé"
                accessibilityRole="switch"
                accessibilityState={{ checked: values.completed }}
                onValueChange={(value) => {
                  void setFieldValue('completed', value);
                }}
                thumbColor={colors.white}
                trackColor={{ false: colors.border, true: colors.primary }}
                value={values.completed}
              />
            </View>
            <ErrorMessage
              message={touched.completed ? errors.completed : undefined}
            />

            <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
              <AppButton
                accessibilityLabel={game ? 'Enregistrer les modifications' : 'Ajouter le jeu'}
                disabled={isSubmitting}
                onPress={() => {
                  void handleSubmit();
                }}
              >
                {game ? 'Enregistrer les modifications' : 'Ajouter le jeu'}
              </AppButton>
              <AppButton
                accessibilityLabel="Annuler et revenir"
                onPress={onBack}
                variant="secondary"
              >
                Annuler
              </AppButton>
            </View>
          </ScrollView>
        )}
      </Formik>
    </Screen>
  );
}
