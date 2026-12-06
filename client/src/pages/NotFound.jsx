import Heading from '../components/Heading'
import { useUiText } from '../utils/uiText'

export default function NotFound() {
    const ui = useUiText();
    return (<div className='min-h-screen bg-gradient flex items-center justify-center'>
        <Heading>{ui('notFound404')}</Heading>
    </div>
    )
}
