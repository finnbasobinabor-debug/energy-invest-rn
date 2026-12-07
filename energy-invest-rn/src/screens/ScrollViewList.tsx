import React from 'react';
import { ScrollView } from 'react-native';
import { PROJECTS } from '../data';
import Row from '../components/ProjectRow';

// Exercise 1A: all 1,000 rows are mounted at once.
export default function ScrollViewList() {
  return (
    <ScrollView>
      {PROJECTS.map(p => <Row key={p.id} item={p} />)}
    </ScrollView>
  );
}
