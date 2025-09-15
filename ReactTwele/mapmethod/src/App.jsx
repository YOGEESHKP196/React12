const fruitlist = ["apple", "bannana", "mango"];

function MyList(){
  return(
    <>
    <ul>
      {fruitlist.map(fruit => <li>{fruit}</li>)}
    </ul>
    </>
  );
}
export default MyList;