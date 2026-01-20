import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import CallRing from "~/icons/call-ring";

const HelperModal = ({
  trigger,
  header,
  description,
  title,
  triggerClassName,
}: {
  trigger: React.ReactNode;
  header?: React.ReactNode;
  description?: React.ReactNode;
  title?: string;
  triggerClassName?: string;
}) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <span className={triggerClassName}>{trigger}</span>
      </DialogTrigger>
      <DialogContent className="w-[600px] rounded-2xl border border-[#3F416B] bg-[#1E293B] justify-center dark-dialog">
        <DialogHeader className="w-full flex flex-col justify-center items-center gap-6 max-w-[370px]">
          <div className="border-[7px] border-[rgba(119,126,144,0.30)] rounded-full p-4">
            {header}
          </div>
          <DialogTitle className="text-white text-center text-[28px] font-semibold">
            {title}
          </DialogTitle>
          <DialogDescription className="text-white text-center font-light">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogClose className="text-white" />
        <div className="flex flex-col gap-6 w-[370px]">
          <div className="flex border border-[#3F416B] rounded-lg p-6 gap-6 w-full">
            <div className="rounded-xl bg-[#1E293B] flex items-center justify-center">
              <CallRing className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white text-2xl font-semibold">
                +998 71 298 74 84
              </span>
              <span className="text-[#14B8A6]">Служба поддержки</span>
            </div>
          </div>
          <div className="flex border border-[#3F416B] rounded-lg p-6 gap-6 w-full">
            <div className="rounded-xl bg-[#1E293B] flex items-center justify-center">
              <CallRing className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white text-2xl font-semibold">
                +998 71 298 74 84
              </span>
              <span className="text-[#14B8A6]">Служба поддержки</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HelperModal;
