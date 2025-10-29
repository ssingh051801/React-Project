import styles from "./Item.module.css"

const Item = ({items}) => {
    return <>
    <ul class="list-group">
        {items.map((item) => (
          <li className="list-group-item papa">{item}
          <button className={`${styles.button} btn btn-info`}
          // onClick={()=> alert("Buy btn clicked")}
          onClick={()=>console.log(`${item} being bought`)}

          >Buy</button>
          

          </li>
          
        ))}
        </ul></>;
  };
  export default Item;
  