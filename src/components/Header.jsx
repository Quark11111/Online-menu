import './styles/Header.scss'
import { db } from '../../firebase'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { useEffect, useState, useRef } from 'react'

const Header = () => {
    const [category, setCategory] = useState([])
    const [loading, setLoading] = useState(true)
    const [isVisible, setIsVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState([])
    const [foods, setFoods] = useState([])
    const searchRef = useRef(null)


    useEffect(() => {
        const fetchFoods = async () => {
            try {
                const foodsCollection = collection(db, 'products')
                const querySnapshot = await getDocs(foodsCollection)
                const foodsData = querySnapshot.docs.map(doc => ({
                    ...doc.data(),
                    id: doc.id,
                    category: doc.data().id
                }))
                setFoods(foodsData)
            } catch (error) {
                console.error('Ошибки загрузки блюд')
            }
        }
        fetchFoods()
    }, [])
    
    const handleSearch = (e) => {
        const value = e.target.value
        setSearchQuery(value)

        if (value.trim() === '') {
            setSearchResults([])
            return
        }

        const filtered = foods.filter(food => 
            food.name.toLowerCase().includes(value.toLowerCase())
        )
        setSearchResults(filtered)
    }


    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setSearchResults([])
                setSearchQuery('')
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        document.addEventListener('touchstart', handleClickOutside)
        
        return () => {document.removeEventListener('mousedown', handleClickOutside) 
                    document.removeEventListener('touchstart', handleClickOutside)} 
    }, [])


    const handleSelectFood = (food) => {
        const element = document.getElementById(`food-${food.id}`)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start'})
        }
        setSearchResults([])
        setSearchQuery('')
    }

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY 

            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setIsVisible(false)
            } else if (currentScrollY < lastScrollY) {
                setIsVisible(true)
            }

            setLastScrollY(currentScrollY)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    useEffect(() => {
       const fetchCategory = async () => {
        try {
            const categoryCollection = collection(db, 'category')
            const q = query(categoryCollection, orderBy('id', 'asc'))
            const querySnapshot = await getDocs(q)

            const categoryData = querySnapshot.docs.map(doc => ({
                firebaseId: doc.id,
                ...doc.data()
            }))

            setCategory(categoryData)
        } catch (error) {
            console.error('Ошибка загрузки категорий')
        } finally {
            setLoading(false)
        }
       } 

    fetchCategory()
    }, [])

    const scrollToCategory = (categoryName) => {
        const element = document.getElementById(`section-${categoryName}`)
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        } else {
            console.log(`Элемент section-${categoryName} не найден`)
        }
    }


    if (loading) return <div>загрузка...</div>

    return (
        <div className={`header ${!isVisible ? 'header--hidden': ''}`}>
            <div className='header__category'>
                {category.map(category => (
                    <div className='header__category-foods' key={category.id} onClick={() => scrollToCategory(category.name)} >
                        <img className='header__category-foods-img' src={category.imgUrl} alt={category.name} />
                        <div className='header__category-foods-name'>{category.name}</div>
                    </div>
                ))}
            </div>
            <div className='header__search' ref={searchRef}>
                <input type="text" className='header__search-input' placeholder='Поиск'
                value={searchQuery} onChange={handleSearch} />
                <button className='header__search-btn' type='submit'>Найти</button>

                {searchResults.length > 0 && (
                    <div className='header__search-dropdown'>
                        {searchResults.map(food => (
                            <div key={food.id} className='header__search-dropdown-item' onClick={() => handleSelectFood(food)}>
                                {food.imgUrl && (
                                    <img src={food.imgUrl} alt={food.name} />
                                )}
                                <span>{food.name}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Header