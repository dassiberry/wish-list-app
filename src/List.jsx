import ListItem from './ListItem';

function List({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <ListItem key={item.id} content={item.value} />
      ))}
    </ul>
  );
}

export default List;