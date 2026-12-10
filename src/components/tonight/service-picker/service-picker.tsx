import { ActionButton } from '@/components/common/action-button';
import type { Provider } from '@/types/streaming';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import styles, {
  CHECK_COLOR,
  CHECK_SIZE,
  UNCHECKED_COLOR,
} from './service-picker.styles';

type ServicePickerProps = {
  providers: Provider[];
  selectedIds: string[]; // the user's saved services
  onSave: (serviceIds: string[]) => void;
  isSaving?: boolean;
};

// Checklist of streaming services with a "Save services" button
export function ServicePicker({
  providers,
  selectedIds,
  onSave,
  isSaving = false,
}: ServicePickerProps) {
  // Starts from the saved services; only sent to the API on "Save"
  const [checked, setChecked] = useState<string[]>(selectedIds);

  const hasChanges =
    checked.length !== selectedIds.length ||
    checked.some((id) => !selectedIds.includes(id));

  function toggle(id: string) {
    setChecked((current) =>
      current.includes(id)
        ? current.filter((checkedId) => checkedId !== id)
        : [...current, id],
    );
  }

  return (
    <View style={styles.panel}>
      {providers.map((provider) => {
        const isChecked = checked.includes(provider.id);
        return (
          <Pressable
            key={provider.id}
            onPress={() => toggle(provider.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isChecked }}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Ionicons
              name={isChecked ? 'checkbox' : 'square-outline'}
              size={CHECK_SIZE}
              color={isChecked ? CHECK_COLOR : UNCHECKED_COLOR}
            />
            <Text style={styles.name}>{provider.name}</Text>
            <Image
              source={provider.logo}
              style={styles.logo}
              contentFit="contain"
            />
          </Pressable>
        );
      })}

      <View style={styles.footer}>
        <ActionButton
          label={isSaving ? 'Saving…' : 'Save services'}
          onPress={() => onSave(checked)}
          disabled={isSaving || !hasChanges}
        />
      </View>
    </View>
  );
}
