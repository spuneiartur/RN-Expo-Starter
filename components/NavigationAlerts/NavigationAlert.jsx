// import { Container } from '@ceb-components';
// import { ContainerBlur } from '@ceb-components-external/blur';
// import {
//   DEFAULT_NAVIGATION_ALERT_THEME,
//   NavigationAlertThemeType,
// } from '@ceb-components-external/navigation-alert/types';
// import React, { useMemo } from 'react';
// import { StyleProp, ViewStyle } from 'react-native';
// import Animated, { Easing, FadeInDown } from 'react-native-reanimated';
// import { createStyleSheet, useStyles } from 'react-native-unistyles';

// /*
// // Make sure to use the NAVIGATION_ALERT_NAV_OPTIONS when
// AlertExample: {
//   screen: AlertExamplePage,
//   options: NAVIGATION_ALERT_NAV_OPTIONS,
// },
// */

// export type NavigationAlertProps = {
//   style?: StyleProp<ViewStyle>;
//   children: React.ReactNode;
//   type?: NavigationAlertThemeType;
// };

// const NavigationAlert = ({ style, children, type = DEFAULT_NAVIGATION_ALERT_THEME }: NavigationAlertProps) => {
//   const { styles, theme } = useStyles(NavigationAlertStylesheet);

//   const innerTheme =
//     theme?.navigationBottomSheet?.[type] ?? theme.navigationBottomSheet[DEFAULT_NAVIGATION_ALERT_THEME];

//   const OverlayContainer = useMemo(() => (innerTheme.blur ? ContainerBlur : Container), [innerTheme.blur]);

//   return (
//     <Container style={styles.container}>
//       <Container style={styles.backdrop}>
//         <OverlayContainer blurType={innerTheme.blur} style={styles.blurView(type)} />
//       </Container>
//       <Animated.View
//         entering={FadeInDown.duration(300).easing(Easing.inOut(Easing.quad))}
//         style={style ? [styles.wrapper(type), style] : styles.wrapper(type)}>
//         {children}
//       </Animated.View>
//     </Container>
//   );
// };

// export default NavigationAlert;

// const NavigationAlertStylesheet = createStyleSheet((theme, rt) => ({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   backdrop: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//   },
//   blurView: (type: NavigationAlertThemeType) => ({
//     flex: 1,
//     backgroundColor: theme.colors[theme.navigationBottomSheet[type].overlayColor],
//   }),
//   wrapper: (type: NavigationAlertThemeType) => ({
//     zIndex: 10,
//     justifyContent: 'flex-end',
//     maxHeight: Math.max(rt.screen.height, rt.screen.width) - rt.insets.top - theme.spacing.xl4,
//     overflow: 'hidden',
//     backgroundColor: theme.colors[theme.navigationBottomSheet[type].backgroundColor],
//   }),
// }));
