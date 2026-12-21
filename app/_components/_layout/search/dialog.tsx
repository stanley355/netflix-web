import { buttonVariants } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { cn } from "cn"
import { TbSearch } from "react-icons/tb"
import { SearchForm } from "./search-form"

export const SearchDialog = () => {
  return (
    <Dialog>
      <DialogTrigger className={cn(buttonVariants({size: "icon", variant: "outline"}), "rounded-full")}>
        <TbSearch />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>
        <SearchForm />
      </DialogContent>
    </Dialog>
  )
}
