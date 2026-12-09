import { useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import styles from './dropdown.styles';

type DropdownProps = {
  value: string; // the currently chosen option
  options: string[]; // all the choices
  onChange: (value: string) => void; // called when the user picks one
};

// a box showing the current value. Tapping it pops up a list of choices.
export function Dropdown({ value, options, onChange }: DropdownProps) {
  const [open, setOpen] = useState(false); // is the pop-up showing?

  return (
    <>
      <Pressable style={styles.box} onPress={() => setOpen(true)}>
        <Text style={styles.value}>{value}</Text>
        <Text>⌄</Text>
      </Pressable>

      {/* Modal = something that floats on top of the whole screen */}
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.popup}>
            <ScrollView>
              {options.map((option) => (
                <Pressable
                  key={option}
                  style={styles.option}
                  onPress={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.optionText,
                      option === value && styles.selected,
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
