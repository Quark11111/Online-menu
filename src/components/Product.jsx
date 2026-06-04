import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { db } from "../../firebase"
import { doc, getDoc, collection, getDocs } from "firebase/firestore"
import './styles/Product.scss'
import { Link } from "react-router-dom"


const Product = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const [recommended, setRecommended] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProduct = async () => {
        try {
            const docRef = doc(db, 'products', id)
            const docSnap = await getDoc(docRef)

            if (docSnap.exists()) {
                setProduct({ firebaseId: docSnap.id, ...docSnap.data() })
            }
        } catch (error) {
            console.error('Ошибка загрузки товара')
        } finally {
            setLoading(false)
        }
    } 
    fetchProduct()
    }, [id])


    useEffect(() => {
        if (!product) return

        const fetchRecommended = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'products'))
                const all = querySnapshot.docs.map(doc => ({
                    firebaseId: doc.id,
                    ...doc.data()
                }))
                const filtered = all 
                    .filter(p => p.category === product.category && p.firebaseId !== product.firebaseId)
                    .slice(0, 6)
                setRecommended(filtered)
            } catch (error) {
                console.error('Ошибка загрузки рекомендаций')
            }
        }
        fetchRecommended()
    }, [product])

    if (loading) return <div>Загркзка...</div>
    if (!product) return <div>Товар не найден</div>

    return (
        <div className='product'>
            <button className='product__back' onClick={() => navigate(-1)}>Назад</button>


            <img className='product__img' src={product.imgUrl} alt={product.name} />
            <div className='product__info'>
                <div className='product__info-name'>{product.name}</div>
                <div className='product__info-price'>{product.price}</div>
                {product.ressept && (
                    <div className='product__info-ressept'>
                        <div className='product__info-ressept-name'>Состав</div>
                        <div className='product__info-ressept-title'>{product.ressept}</div>
                    </div>
                )}
            </div>


            {recommended.length > 0 && (
                <div className='product__recommended'>
                    <div className='product__recommended-name'>Рекомендаций</div>
                    <div className="product__recommended-list">
                        {recommended.map(item => (
                            <Link className='product__recommended-list-card' to={`/products/${item.firebaseId}`} key={item.firebaseId}>
                                    <img className='product__recommended-list-card-img' src={item.imgUrl} alt={item.name} />
                                    <div className='product__recommended-list-card-name'>{item.name}</div>
                                    <div className='product__recommended-list-card-price'>{item.price} ₸</div>

                                </Link>
                        ))}
                    </div>

                </div>
            )}
        </div>
    )
}

export default Product