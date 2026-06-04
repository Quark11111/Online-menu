import './styles/Home.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBagShopping } from '@fortawesome/free-solid-svg-icons'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../../firebase'

const Home = () => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [categories, setCategories] = useState([])

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const categoriesCollection = collection(db, 'category')
                const q = query(categoriesCollection, orderBy('id', 'asc'))
                const querySnapshot = await getDocs(q)

                const categoriesData = querySnapshot.docs.map(doc => ({
                    firebaseId: doc.id,
                    ...doc.data()
                }))

                setCategories(categoriesData)
            } catch (error) {
                console.error('Ошибка загрузки категорий: ', error)
            }
        }
        fetchCategories()
    }, [])
    
        useEffect(() => {
           const fetchProducts = async () => {
            try {
                const productsCollection = collection(db, 'products')
                const querySnapshot = await getDocs(productsCollection)
    
                const productsData = querySnapshot.docs.map(doc => ({
                    firebaseId: doc.id,
                    ...doc.data()
                }))
    
                setProducts(productsData)
            } catch (error) {
                console.error('Ошибка загрузки категорий')
            } finally {
                setLoading(false)
            }
           } 
    
        fetchProducts()
        }, [])
    
        if (loading) return <div>загрузка...</div>

        const getProductsByCategory = (categoryName) => {
            return products.filter(product => product.category === categoryName)
        }

    return (
        <div className="home">  
            {categories.map(category => {
                const categoryProducts = getProductsByCategory(category.name)
                if (categoryProducts.length === 0) return null

                return (
                    <div key={category.id} className='home__category-block' id={`section-${category.name}`}>
                        <h2 className='home__category-title'>{category.name}</h2>
                        <div className='home__catalog'>
                            {categoryProducts.map(product => (
                                <Link className='home__catalog-card' to={`/products/${product.firebaseId}`} key={product.firebaseId}>
                                    <img className='home__product-img' src={product.imgUrl} alt={product.name} />
                                    <div className='home__product-name'>{product.name}</div>
                                    <div className='home__product-price'>{product.price} ₸</div>

                                </Link>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Home

