
import { TextInput } from 'react-native';

// The screen owns the text, so it passes value and onChangeText in
export default function SearchBar({ value, onChangeText, onSubmit }) {
    return (
        <TextInput
            value={value}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmit}
            placeholder="Search a country..."
        />
    );
}
