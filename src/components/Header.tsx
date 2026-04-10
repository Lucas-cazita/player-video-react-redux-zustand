import { useCurrentLesson, useCurrentModule, useStore } from "../zustand-store"

/* import { useAppSelector } from '../store'
import { useCurrentLesson } from '../store/slices/player' */


const Header = () => {
    const currentModule = useCurrentModule()
    const currentLesson = useCurrentLesson()
    //const isCourseLoading = useAppSelector(state => state.player.isLoading)

    const isLoading = useStore(state => state.isLoading)

    if (isLoading) return

    return (
        <>
            <div className='flex flex-col gap-1'>
                {isLoading ? (
                    <>
                        <div className='h-5 w-40 bg-zinc-400 rounded-md animate-pulse' />
                        <div className='h-5 w-80 bg-zinc-500 rounded-md animate-pulse' />

                    </>

                ) : (
                    <>
                        <h1 className='text-2xl font-bold'>{currentLesson?.title}</h1>
                        <span className='text-sm text-zinc-400'>Módulo "{currentModule?.title}"</span>
                    </>
                )
                }
            </div>
        </>
    )
}

export default Header
