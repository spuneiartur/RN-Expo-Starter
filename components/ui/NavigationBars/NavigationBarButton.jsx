// import { Container, TouchableArea } from '@ceb-components';
// import { useNavigation } from '@react-navigation/native';
// import { useCallback } from 'react';
// import { createStyleSheet, useStyles } from 'react-native-unistyles';
// import { NavigationBarButtonItemComponentType, NavigationBarButtonType, NavigationBarThemeType } from './types';

// const NavigationBarButton = ({
//   isRight,
//   type,
//   onPress,
//   disabled,
//   offset,
//   themeType,
//   NavigationBarButtonItemComponent,
// }: {
//   isRight?: boolean;
//   type?: NavigationBarButtonType | string;
//   onPress?: () => void;
//   disabled?: boolean;
//   offset?: number;
//   themeType: NavigationBarThemeType;
//   NavigationBarButtonItemComponent?: NavigationBarButtonItemComponentType;
// }) => {
//   const { styles } = useStyles(NavigationBarButtonStylesheet);

//   const navigation = useNavigation();

//   const isBackButton = type === 'back';

//   const enabled = isBackButton ? true : !!onPress && !!type && !disabled;

//   const _onPress = useCallback(() => {
//     if (!enabled) {
//       return;
//     }
//     if (!onPress && isBackButton) {
//       if (navigation.canGoBack()) {
//         navigation.goBack();
//         return;
//       }
//     }
//     onPress?.();
//   }, [navigation, onPress, enabled, type]);

//   // TODO see how and where we should use disable tint

//   return (
//     <TouchableArea disabled={!enabled} style={styles.container(themeType)} onPress={enabled ? _onPress : undefined}>
//       <Container style={styles.wrapper(themeType, isRight)}>
//         {type && NavigationBarButtonItemComponent ? (
//           <NavigationBarButtonItemComponent themeType={themeType} type={type} offset={offset} isRight={isRight} />
//         ) : null}
//       </Container>
//     </TouchableArea>
//   );
// };

// export default NavigationBarButton;

// const NavigationBarButtonStylesheet = createStyleSheet((theme) => ({
//   container: (themeType: NavigationBarThemeType) => ({
//     maxWidth: theme?.navigationBar?.[themeType]?.buttonView?.maxWidth ?? '38%',
//     minWidth: theme?.navigationBar?.[themeType]?.buttonView?.minWidth ?? 56,
//     height: '100%',
//     overflow: 'hidden',
//   }),
//   wrapper: (themeType: NavigationBarThemeType, isRight?: boolean) => ({
//     alignItems: isRight ? 'flex-end' : 'flex-start',
//     justifyContent: 'center',
//     height: '100%',
//     ...(isRight
//       ? { marginRight: theme?.navigationBar?.[themeType]?.horizontalPadding ?? 16 }
//       : { marginLeft: theme?.navigationBar?.[themeType]?.horizontalPadding ?? 16 }),
//     overflow: 'visible',
//   }),
// }));
