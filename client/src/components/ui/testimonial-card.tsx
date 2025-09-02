import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { FaLinkedin } from "react-icons/fa"

export interface TestimonialAuthor {
  name: string
  position: string
  avatar: string
  linkedinUrl?: string
}

export interface TestimonialCardProps {
  author: TestimonialAuthor
  text: string
  href?: string
  className?: string
}

export function TestimonialCard({ 
  author,
  text,
  href,
  className
}: TestimonialCardProps) {
  const Card = 'div'
  
  return (
    <Card
      className={cn(
        "flex flex-col rounded-lg border border-[#19181A]",
        "bg-[#0F0F11]",
        "p-4 text-start sm:p-6",
        "max-w-[320px] sm:max-w-[320px]",
        className
      )}
      data-testid={`card-testimonial-${author.name.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarImage src={author.avatar} alt={author.name} />
        </Avatar>
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-2">
            <h3 className="text-md font-semibold leading-none text-white" data-testid={`text-author-name-${author.name.replace(/\s+/g, '-').toLowerCase()}`}>
              {author.name}
            </h3>
            {author.linkedinUrl && (
              <a
                href={author.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
                data-testid={`link-linkedin-${author.name.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <FaLinkedin size={16} />
              </a>
            )}
          </div>
          <p className="text-sm text-gray-400" data-testid={`text-author-position-${author.name.replace(/\s+/g, '-').toLowerCase()}`}>
            {author.position}
          </p>
        </div>
      </div>
      <p className="sm:text-md mt-4 text-sm text-gray-300" data-testid={`text-testimonial-content-${author.name.replace(/\s+/g, '-').toLowerCase()}`}>
        {text}
      </p>
    </Card>
  )
}