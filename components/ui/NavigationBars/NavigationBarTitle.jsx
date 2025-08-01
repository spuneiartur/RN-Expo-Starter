// import { Container, TextCaption, TextP2, TextP3, TouchableArea } from '@ceb-components';
// import React from 'react';
// import { createStyleSheet, useStyles } from 'react-native-unistyles';
// import { NavigationBarTextComponentType, NavigationBarThemeType } from './types';

// const NavigationBarTitle = ({
//   title,
//   subtitle,
//   onPress,
//   themeType,
//   NavigationBarTitleComponent,
//   NavigationBarTitleWithSubtitleComponent,
//   NavigationBarSubtitleComponent,
// }: {
//   title?: string;
//   subtitle?: string;
//   onPress?: () => void;
//   themeType: NavigationBarThemeType;
//   NavigationBarTitleComponent?: NavigationBarTextComponentType;
//   NavigationBarTitleWithSubtitleComponent?: NavigationBarTextComponentType;
//   NavigationBarSubtitleComponent?: NavigationBarTextComponentType;
// }) => {
//   const { theme, styles } = useStyles(NavigationBarTitleStylesheet);

//   const hasSubtitle = subtitle && subtitle?.length > 0;

//   const TitleComponent = !hasSubtitle
//     ? (NavigationBarTitleComponent ?? TextP2)
//     : (NavigationBarTitleWithSubtitleComponent ?? TextP3);

//   const SubtitleComponent = NavigationBarSubtitleComponent ?? TextCaption;

//   return title && title?.length > 0 ? (
//     <Container style={styles.container}>
//       <TouchableArea style={styles.wrapper} onPress={onPress} disabled={!onPress}>
//         {!hasSubtitle ? (
//           <TitleComponent
//             color={theme.navigationBar[themeType].title.color ?? 'white'}
//             fontWeight={theme.navigationBar[themeType].title.fontWeight ?? 'bold'}
//             textAlign={theme.navigationBar[themeType].title.textAlign ?? 'center'}
//             numberOfLines={1}>
//             {title}
//           </TitleComponent>
//         ) : (
//           <>
//             <TitleComponent
//               color={theme.navigationBar[themeType].titleWithSubtitle.color ?? 'white'}
//               fontWeight={theme.navigationBar[themeType].titleWithSubtitle.fontWeight ?? 'bold'}
//               textAlign={theme.navigationBar[themeType].titleWithSubtitle.textAlign ?? 'center'}
//               numberOfLines={1}>
//               {title}
//             </TitleComponent>
//             <SubtitleComponent
//               color={theme.navigationBar[themeType].subtitle.color ?? 'white'}
//               fontWeight={theme.navigationBar[themeType].subtitle.fontWeight ?? 'semiBold'}
//               textAlign={theme.navigationBar[themeType].subtitle.textAlign ?? 'center'}
//               numberOfLines={1}>
//               {subtitle}
//             </SubtitleComponent>
//           </>
//         )}
//       </TouchableArea>
//     </Container>
//   ) : null;
// };

// export default NavigationBarTitle;

// const NavigationBarTitleStylesheet = createStyleSheet({
//   container: {
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     flexDirection: 'row',
//     flex: 1,
//     paddingHorizontal: 8,
//   },
//   wrapper: {
//     flexDirection: 'column',
//     gap: 0,
//     width: '100%',
//   },
// });
