import { useParams } from 'react-router'
import Button from '../../components/Button/Button'
import { products } from '../../data';
import s from './ProductPage.module.css'
export default function ProductPage(){
    console.log(useParams())
    let {id: productId} = useParams();
    let product = products.find(product=>product.id == productId)
    return(
        <div className="container">
            <section className={s.product}>
                <div className={s.img}>
                    <img src={product.img} alt="" />
                </div>
                <div className={s.body}>
                    <h2 className={s.title}>{product.name}</h2>
                    <p className={s.text}>{product.description}</p>
                    <p className={s.price}>{product.price}$</p>
                    <Button text='В корзину'/>
                </div>
            </section>
        </div>
    )
}