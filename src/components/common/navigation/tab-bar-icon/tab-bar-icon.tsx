import Ionicons from '@react-native-vector-icons/ionicons';
import { ComponentProps } from 'react';
import { ColorValue } from 'react-native';
type IconName = ComponentProps<typeof Ionicons>['name'];

type TabBarIconProps = {
  iconFocused: IconName;
  iconUnfocused?: IconName; // for all current icons, unfocused is <focused>-'outline'. If this is not the case for an icon use this override
  color: ColorValue;
  size: number;
  focused: boolean;
};

export function TabBarIcon({
  iconFocused,
  iconUnfocused,
  color,
  size,
  focused,
}: TabBarIconProps) {
  const unfocusedIcon = iconUnfocused ?? (`${iconFocused}-outline` as IconName);
  const name = focused ? iconFocused : unfocusedIcon;
  return <Ionicons name={name} size={size} color={color} />;
}
