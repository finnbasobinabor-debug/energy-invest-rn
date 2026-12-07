import React from 'react';
import { FlatList } from 'react-native';
import { PROJECTS, Project } from '../data';
import Row, { ROW_HEIGHT } from '../components/ProjectRow';

const renderItem = ({ item }: { item: Project }) => <Row item={item} />;
const keyExtractor = (p: Project) => p.id;
const getItemLayout = (_: unknown, index: number) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index });

// Exercise 1B: only rows near the viewport are mounted (virtualization).
export default function FlatListList() {
  return (
    <FlatList
      data={PROJECTS}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      initialNumToRender={12}
      windowSize={7}
      maxToRenderPerBatch={10}
      removeClippedSubviews
    />
  );
}
