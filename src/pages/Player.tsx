import { MessageCircle } from 'lucide-react'
import Video from '../components/Video'
import Header from '../components/Header'
import Module from '../components/Module'
// import { useAppDispatch, useAppSelector } from '../store'
// import { loadCourse, useCurrentLesson } from '../store/slices/player'
import { useEffect } from 'react'
import { useCurrentLesson, useStore } from '../zustand-store'

{/*
    TODO: 
        - Deixar o site responsivo
*/}

const Player = () => {
    /* const dispatch = useAppDispatch()
    const isCourseLoading = useAppSelector(state => state.player.isLoading)

    const modules = useAppSelector(state => {
        return state.player.course?.modules
    }) */

    const course = useStore(state => state.course)
    const load = useStore(state => state.load)
    const isLoading = useStore(state => state.isLoading)

    const currentLesson = useCurrentLesson()

    useEffect(() => {
        if (currentLesson) {
            document.title = `Assistindo: ${currentLesson.title}`
        }
    }, [currentLesson])

    /* useEffect(() => {
        dispatch(loadCourse())
    }, []) */

    useEffect(() => {
        load()
    }, [])

    return (
        <div className='h-screen text-zinc-50 flex justify-center items-center'>
            <div className='flex w-275 flex-col gap-6'>

                {/* Menu */}
                <div className='flex items-center justify-between'>

                    <Header />
                    {/* {isCourseLoading ? ( */}
                    {isLoading ? (
                        <div className='bg-violet-500 h-10 w-40 animate-pulse rounded' />
                    ) : (

                        <button className='flex items-center gap-2 rounded bg-violet-500 px-3 py-2 text-sm font-medium text-white hover:bg-violet-600 cursor-pointer'>
                            <MessageCircle className='w-4 h-4' />
                            Deixar feedback
                        </button>
                    )}
                </div>

                <main className='relative flex overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 shadow pr-80'>

                    {/* Player */}
                    <div className='flex-1 '>
                        <Video />
                    </div>

                    {/* Menu Lateral */}
                    <aside className='absolute top-0 bottom-0 right-0 w-80 border-l border-zinc-800 bg-zinc-900 divide-y-2 divide-zinc-900 overflow-y-scroll scrollbar scrollbar-track-zinc-950 scrollbar-thumb-zinc-800'>
                        {course?.modules && course.modules.map((module, index) => {
                            return (
                                <Module
                                    key={module.id}
                                    moduleIndex={index}
                                    title={module.title}
                                    amountOfLessons={module.lessons.length} />
                            )
                        })}

                        {isLoading && Array.from({ length: 2 }).map((_, index) => (

                            <div key={index}>
                                <div className='flex h-20 w-full items-center gap-3 bg-zinc-800 p-4 cursor-pointer animate-pulse'>
                                    <div className='flex h-10 w-10 rounded-full items-center justify-center bg-zinc-950 text-xs animate-pulse' />


                                    <div className='flex flex-col gap-1 text-left'>
                                        <div className="h-3 w-10 rounded-md animate-pulse bg-zinc-400" />
                                        <div className="h-3 w-5 rounded-md animate-pulse bg-zinc-500" />
                                    </div>

                                </div>

                                <div>
                                    <div className='relative flex flex-col gap-4 p-6'>


                                        {Array.from({ length: 3 }).map((_, index) => {

                                            return <div key={index} className="h-3 w-full rounded-md bg-zinc-400 animate-pulse" />

                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </aside>
                </main>
            </div>
        </div >
    )
}

export default Player
