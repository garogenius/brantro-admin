import avatar1 from '@/assets/images/avatars/avatar-1.jpg'
import avatar2 from '@/assets/images/avatars/avatar-2.jpg'
import avatar3 from '@/assets/images/avatars/avatar-3.jpg'
import avatar4 from '@/assets/images/avatars/avatar-4.jpg'
import avatar5 from '@/assets/images/avatars/avatar-5.jpg'
import avatar6 from '@/assets/images/avatars/avatar-6.jpg'
import avatar7 from '@/assets/images/avatars/avatar-7.jpg'

import cover1 from '@/assets/images/cover/1.jpeg'
import cover2 from '@/assets/images/cover/2.jpeg'
import cover3 from '@/assets/images/cover/3.jpeg'
import cover4 from '@/assets/images/cover/4.jpeg'
import cover5 from '@/assets/images/cover/5.jpeg'

const avatars = [avatar1, avatar2, avatar3, avatar4, avatar5, avatar6, avatar7]
const covers = [cover1, cover2, cover3, cover4, cover5]

export const getRandomAvatar = (seed?: number | string) => {
    if (seed) {
        const s = typeof seed === 'number' ? seed : seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        return avatars[s % avatars.length]
    }
    return avatars[Math.floor(Math.random() * avatars.length)]
}

export const getRandomCover = (seed?: number | string) => {
    if (seed) {
        const s = typeof seed === 'number' ? seed : seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        return covers[s % covers.length]
    }
    return covers[Math.floor(Math.random() * covers.length)]
}

export default avatars
