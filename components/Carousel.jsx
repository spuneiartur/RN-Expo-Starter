import React, { useImperativeHandle, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

const InnerCarousel = (props, outerRef) => {
    const { style, flatListStyle, contentContainerStyle, ...restProps } = props;

    const innerRef = useRef(null);

    useImperativeHandle(outerRef, () => innerRef.current, []);

    return (
        <View style={style ? [styles.container, style] : styles.container}>
            <FlatList
                ref={innerRef}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                style={flatListStyle ? [styles.flatListStyle, flatListStyle] : styles.flatListStyle}
                contentContainerStyle={
                    contentContainerStyle
                        ? [styles.contentContainerStyle, contentContainerStyle]
                        : styles.contentContainerStyle
                }
                {...restProps}
            />
        </View>
    );
};

const styles = StyleSheet.create(() => ({
    container: {
        width: '100%',
        overflow: 'hidden',
    },
    flatListStyle: {
        width: '100%',
    },
    contentContainerStyle: {
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
}));

// Create a forwarded ref component
const Carousel = React.forwardRef(InnerCarousel);

export { Carousel };
