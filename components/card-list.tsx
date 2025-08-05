import MessageBox from "./message-box"
import Paginate from "./paginate"
import VideoCard from "./video-card"
import { Button } from "./ui/button"
import { Grid3X3, List, LayoutGrid } from "lucide-react"
import doodstream from "@/lib/doodstream"

const CardList = async ({
  page,
  per_page,
  fld_id,
}: {
  page: number
  per_page: number
  fld_id: string | undefined
}) => {
  const data = await doodstream.listFiles({ page, per_page, fld_id })

  if (!data.result.results) {
    return (
      <MessageBox title="No videos found" variant="info">
        <p className="text-center text-slate-400">This Channel doesn&apos;t have any videos yet.</p>
      </MessageBox>
    )
  }

  return (
    <div className="flex flex-col space-y-6">
      {/* Search Results Header */}
      <div className="flex items-center justify-between">
        <div className="search-results">
          <p className="text-slate-400">
            {data.result.results} video{data.result.results !== 1 ? 's' : ''} found
          </p>
        </div>
        
        {/* View Toggle Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-white hover:bg-slate-700"
            title="Grid View"
          >
            <LayoutGrid className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-white hover:bg-slate-700"
            title="List View"
          >
            <List className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {data.result.files.map((video: any) => {
          return <VideoCard key={video.file_code} video={video}></VideoCard>
        })}
      </div>
      
      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <Paginate total={data.result.total_pages} current={page}></Paginate>
      </div>
    </div>
  )
}

export default CardList

