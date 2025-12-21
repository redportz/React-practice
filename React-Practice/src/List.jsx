
function List({category = "Unknown", items= [], calories = 0}){

    // fruits.sort((a,b) => a.name.localeCompare(b.name)) //Alphabetical
    // fruits.sort((a,b) => b.name.localeCompare(a.name)) /Rev alphabetical
    // fruits.sort((a,b) => a.calories - b.calories) //Numerical
    // fruits.sort((a,b) => b.calories - a.calories) // Rev numerical

    // const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
    // const highCalFruits = fruits.filter(fruit => fruit.calories >= 100);

    const listItems = items.map(item => <li key = {item.id}>
                                                                {item.name}: &nbsp;
                                                                <b>{item.calories}</b></li>);

    return(
        <>
        <h3 className="list-category">{category}</h3>
        <ol className="list-items">
            {listItems}
        </ol>
        </>
    );
}

export default List