import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

type SearchProps = {
  placeholder?: string;
  onPress?: string;
  value?: string;
  onChangeText?: ((text: string) => void) | undefined;
};

export default function Searchbar({
  value,
  onChangeText,
  onPress,
  placeholder,
}: SearchProps) {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#ab8bff"
      />

      <TextInput
        placeholder="Search for a Movie"
        value={value}
        onChangeText={onChangeText}
        className="flex-1 ml-2 text-white outline-none"
      />
    </View>
  );
}
