import { View, } from "react-native";
import { FlatList } from 'react-native';
import styles from "./style";
import { FC } from "react";


interface ListProps<ItemT> {
    data: ItemT[];
    renderItemComponent?: (({ item }: { item: any }) => JSX.Element) | null | undefined;
    itemSeparatorComponent?: (() => JSX.Element) | null | undefined | any,
    listEmptyComponent?: JSX.Element | null | undefined;
    scrollEnabled?: boolean | undefined,
    listHeaderComponent?: (() => JSX.Element) | null | undefined
    maxHeight?: number

}

const List = <ItemT,>({
    data,
    renderItemComponent,
    itemSeparatorComponent,
    listEmptyComponent,
    listHeaderComponent,
    scrollEnabled,
    maxHeight
}: ListProps<ItemT>) => {
    const {
        container,
    } = styles;



    return (
        <View style={container}>
            <FlatList
                data={data}
                ListHeaderComponent={listHeaderComponent}
                scrollEnabled={scrollEnabled || false}
                showsVerticalScrollIndicator={false}
                style={{ maxHeight: maxHeight }}
                renderItem={renderItemComponent}
                ItemSeparatorComponent={itemSeparatorComponent}
                ListEmptyComponent={listEmptyComponent}
                nestedScrollEnabled={true}
            />
        </View>
    );
};



export default List;
