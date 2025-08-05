import { Card, CardContent } from "./ui/card"
import { humanDuration, naturalTime } from "@/lib/utils"
import { Play, Heart } from "lucide-react"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import LikeButton from "./like-button"
import Link from "next/link"
import Thumbnail from "./thumbnail"

const VideoCard = ({ video }: any) => {
  return (
    <Card className="border-0 rounded-lg bg-slate-800 hover:bg-slate-700 transition-all duration-300 overflow-hidden group video-card-hover">
      <div className="relative">
        <Thumbnail single_img={video.single_img} splash_img={video.splash_img} title={video.title} />
        
        {/* Play Button Overlay */}
        <Link href={`/e/${video.file_code}`} className="play-button-overlay">
          <Button 
            size="lg" 
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-green-600 hover:bg-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center"
            aria-label={`Play ${video.title}`}
          >
            <Play className="h-6 w-6 ml-1" fill="currentColor" />
          </Button>
        </Link>
        
        {/* Duration Badge */}
        <Badge className="absolute bottom-2 right-2 px-2 py-1 bg-black bg-opacity-80 text-white text-xs">
          {humanDuration(video.length)}
        </Badge>
        
        {/* Add to Playlist Button */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-50 hover:bg-opacity-70 text-white"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      
      <CardContent className="p-4 bg-slate-800">
        <Link
          href={`/e/${video.file_code}`}
          className="block line-clamp-2 text-sm md:text-base font-semibold text-white hover:text-green-400 focus:text-green-400 transition-colors duration-200 mb-2"
          aria-label={`Watch ${video.title}`}
        >
          {video.title}
        </Link>
        
        <div className="flex flex-row justify-between items-center text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{naturalTime(video.uploaded + ".000Z")}</span>
          </div>
          <LikeButton file={video} className="ml-2 text-slate-400 hover:text-green-400" />
        </div>
      </CardContent>
    </Card>
  )
}

export default VideoCard

