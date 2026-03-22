import NoteForm from "@/components/ui/NoteForm"
import Notelist from "@/components/ui/Notelist"

const Home = () => {
  return (
    <div className="flex items-center justify-center px-4 py-4 bg-gray-50 max-w-screen-sm mx-auto w-full">
        <div className="w-full">
            <h1 className="text-3xl font-bold text-cente mb-6">Notenest</h1>
            <div className="p-6 bg-white rounded-lg shadow">
                <NoteForm/>
            </div>
            <Notelist/>
        </div>
    </div>
  )
}

export default Home
