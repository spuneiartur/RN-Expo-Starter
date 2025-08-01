import { Stack } from 'expo-router';
import { NAVIGATION_BOTTOM_SHEET_NAV_OPTIONS } from '../../components/BottomSheets/constants';

const ExamplesLayout = () => {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}>
            <Stack.Screen name='bottom-sheet-content' options={NAVIGATION_BOTTOM_SHEET_NAV_OPTIONS} />
        </Stack>
    );
};

export default ExamplesLayout;
