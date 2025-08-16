import { calculateFine } from "@/api/borrows";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DateTimePicker } from "@/components/ui/datetime-picker";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Borrow } from "@/types";
import { format } from "date-fns";
import { useEffect, useState } from "react";

interface ReturnDialogProps {
  borrow: Borrow | undefined;
  open: boolean;
  onOpenChange: (value: boolean) => void;
  onReturnHandler: (returnDate: Date, fine: number) => void;
}
export function ReturnDialog({
  borrow,
  open,
  onOpenChange,
  onReturnHandler,
}: ReturnDialogProps) {
  const [confirmation, setConfirmation] = useState(false);
  const [returnDate, setReturnDate] = useState<Date | undefined>(new Date());
  const [daysOverdue, setDaysOverdue] = useState(borrow?.daysOverdue || 0);
  const [fine, setFine] = useState(borrow?.fine || 0);

  const fetchGetFine = async (returnDate: Date, dueDate: Date) => {
    const { data } = await calculateFine({ returnDate, dueDate });
    setFine(data.fine);
    setDaysOverdue(data.diffDays);
  };

  useEffect(() => {
    if (borrow && returnDate) {
      const dueDate = new Date(borrow?.dueDate);
      fetchGetFine(returnDate, dueDate);
    }
  }, [returnDate, borrow]);

  if (!borrow || Object.keys(borrow).length <= 0) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        onOpenChange(value);
        setReturnDate(new Date());
      }}
    >
      <form>
        <DialogContent className="sm:max-w-3/4">
          <DialogHeader>
            <DialogTitle>Book Returns</DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="member">Member</Label>
              <Input
                id="member"
                name="member"
                value={borrow.member?.name}
                disabled
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="book">Book</Label>
              <Input
                id="book"
                name="book"
                value={borrow.book?.title}
                disabled
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="borrowDate">Borrow Date</Label>
              <Input
                id="borrowDate"
                name="borrowDate"
                value={format(borrow.borrowDate, "yyyy-MM-dd")}
                disabled
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                name="dueDate"
                value={format(borrow.dueDate, "yyyy-MM-dd")}
                disabled
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="returnDate">Return Date</Label>
              <DateTimePicker
                hideTime
                required
                onChange={(date) => setReturnDate(date)}
                value={returnDate}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="returnDate">Days Overdue</Label>
              <Input
                id="daysOverdue"
                name="daysOverdue"
                value={daysOverdue}
                readOnly
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="returnDate">Fine</Label>
              <Input id="fine" name="fine" value={fine} readOnly />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox
              id="confirmation"
              checked={confirmation}
              onCheckedChange={(value) => setConfirmation(Boolean(value))}
            />
            <Label
              htmlFor="confirmation"
              className="font-extrabold text-muted-foreground"
            >
              Mark if the book has been returned and the fine has been paid out
            </Label>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={!confirmation}
              onClick={() => {
                if (returnDate) {
                  onReturnHandler(returnDate, fine);
                  setConfirmation(false);
                }
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
