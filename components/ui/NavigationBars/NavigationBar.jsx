// import { Container } from '@ceb-components';
// import { useNavigation } from '@react-navigation/native';
// import React, { useLayoutEffect, useMemo } from 'react';
// import { StatusBar } from 'react-native';
// import { createStyleSheet, useStyles } from 'react-native-unistyles';
// import NavigationBarButton from './NavigationBarButton';
// import NavigationBarTitle from './NavigationBarTitle';
// import { DEFAULT_NAVIGATION_BAR_THEME, NavigationBarProps, NavigationBarThemeType } from './types';

// /*
// // https://reactnavigation.org/docs/use-prevent-remove
// const navigation = useNavigation();
// usePreventRemove(true, ({ data }) => {
//   // Ask the user if they want to leave the screen
//   if (allowed) {
//     navigation.dispatch(data.action);
//   }
// });
// */

// const NavigationBar = ({
//   children,
//   title,
//   subtitle,
//   onTitlePress,
//   headerLeft,
//   leftOffset,
//   onLeftPress,
//   leftDisabled,
//   headerRight,
//   rightOffset,
//   onRightPress,
//   rightDisabled,
//   statusBarPadding = true,
//   type = DEFAULT_NAVIGATION_BAR_THEME,
//   NavigationBarButtonItemComponent,
//   NavigationBarTitleComponent,
//   NavigationBarTitleWithSubtitleComponent,
//   NavigationBarSubtitleComponent,
// }: NavigationBarProps) => {
//   const navigation = useNavigation();

//   const { styles, theme } = useStyles(NavigationBarStylesheet);

//   const { showHairlineView, statusBarStyle } = useMemo(() => {
//     return {
//       showHairlineView: !!theme?.navigationBar?.[type]?.hairlineView,
//       statusBarStyle: theme?.navigationBar?.[type]?.statusBarStyle ?? 'dark-content',
//     };
//   }, [type, theme]);

//   useLayoutEffect(() => {
//     if (title) {
//       navigation.setOptions({ title });
//     }
//   }, [title]);

//   return (
//     <Container style={styles.container(type)}>
//       {statusBarPadding === false ? null : <Container style={styles.statusBarPlaceholder} />}
//       <Container style={styles.bar(type)}>
//         <NavigationBarButton
//           themeType={type}
//           type={headerLeft}
//           onPress={onLeftPress}
//           offset={leftOffset}
//           NavigationBarButtonItemComponent={NavigationBarButtonItemComponent}
//           disabled={leftDisabled}
//         />
//         <NavigationBarTitle
//           themeType={type}
//           title={title}
//           subtitle={subtitle}
//           onPress={onTitlePress}
//           NavigationBarTitleComponent={NavigationBarTitleComponent}
//           NavigationBarTitleWithSubtitleComponent={NavigationBarTitleWithSubtitleComponent}
//           NavigationBarSubtitleComponent={NavigationBarSubtitleComponent}
//         />
//         <NavigationBarButton
//           themeType={type}
//           type={headerRight}
//           onPress={onRightPress}
//           isRight={true}
//           offset={rightOffset}
//           disabled={rightDisabled}
//           NavigationBarButtonItemComponent={NavigationBarButtonItemComponent}
//         />
//       </Container>
//       {children}
//       {showHairlineView ? <Container style={styles.hairlineView(type)} /> : null}
//       <StatusBar
//         barStyle={statusBarStyle}
//         animated={true}
//         backgroundColor={theme.colors.transparent}
//         translucent={true}
//       />
//     </Container>
//   );
// };

// export default NavigationBar;

// const NavigationBarStylesheet = createStyleSheet((theme, rt) => ({
//   container: (type: NavigationBarThemeType) => ({
//     backgroundColor:
//       theme.colors?.[theme.navigationBar?.[type]?.backgroundColor] ??
//       theme.colors[theme.navigationBar.default.backgroundColor] ??
//       theme.colors.brandPrimary500,
//     flexDirection: 'column',
//     width: '100%',
//     ...(theme.shadows?.[theme.navigationBar?.[type]?.shadowType ?? 'none'] ?? {}),
//   }),
//   bar: (type: NavigationBarThemeType) => ({
//     height:
//       theme.navigationBar?.[type]?.navBarHeightWithoutTopInset ??
//       theme.navigationBar.default.navBarHeightWithoutTopInset ??
//       64,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '100%',
//   }),
//   statusBarPlaceholder: {
//     height: rt.insets.top,
//     width: '100%',
//   },
//   hairlineView: (type: NavigationBarThemeType) => ({
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height:
//       theme.navigationBar?.[type]?.hairlineView?.height ?? theme?.navigationBar?.default?.hairlineView?.height ?? 0.5,
//     backgroundColor:
//       theme.colors?.[theme.navigationBar?.[type]?.hairlineView?.backgroundColor ?? 'transparent'] ??
//       theme.colors.brandPrimary500,
//   }),
// }));
