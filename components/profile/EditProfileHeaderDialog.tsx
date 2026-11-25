import { toast } from "sonner";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { getAccessToken } from "@/app/actions/auth";
import { EventsAPI } from "@/lib/services/api/events-api";
import { errorStyle, successStyle } from "@/lib/toaster-styles";

interface UserData {
  name?: string;
  email?: string;
  image_profile_url?: string;
}

interface ProfileHeaderProps {
  data: UserData;
  fetchProfile: () => Promise<void>;
}

export const EditProfileHeaderDialog = ({
  data,
  fetchProfile,
}: ProfileHeaderProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [name, setName] = useState<string | undefined>(data?.name);
  const [email, setEmail] = useState<string | undefined>(data?.email);
  const [imageProfileUrl, setImageProfileUrl] = useState<string | undefined>(
    data?.image_profile_url
  );
  const [selectedFile, setSelectedFile] = useState<any>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      setImageProfileUrl("/images/placeholder.png");
      return;
    }

    setImageProfileUrl(URL.createObjectURL(e.target.files?.[0]));
    setSelectedFile(e.target.files?.[0]);
  };

  const editData = async (
    e: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("_method", String("put"));
    formData.append("name", String(name));
    formData.append("image_profile", selectedFile);

    const token = await getAccessToken();

    try {
      setLoading(true);
      const response = await EventsAPI.editProfileHeader({
        formData,
        token: token ?? "",
      });
      if (response.success) {
        toast.success(response.message, { style: successStyle });
        await fetchProfile();
        setOpen(false);
      } else {
        toast.error(response.message, { style: errorStyle });
      }
    } catch (error) {
      toast.error("something error", { style: errorStyle });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  useEffect(() => setSelectedFile(selectedFile), [selectedFile]);

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger
        render={
          <Button
            variant="brutalism"
            size="md"
            className="font-bold bg-red-600 text-white border-black"
          />
        }
      >
        Ubah
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] shadow-[8px_8px_0px_0px_#323232] hover:shadow-[4px_4px_0px_0px_#323232] transition-all ease-in-out border-2 font-grotesk">
        <DialogHeader className="w-full p-1">
          <DialogTitle>Ubah data</DialogTitle>
        </DialogHeader>
        <form className="flex flex-col gap-3" onSubmit={editData}>
          <div className="flex justify-center items-center">
            <Avatar size="xl">
              <AvatarImage
                src={imageProfileUrl || "/images/profile.jpg"}
                alt="shadcn"
              />
              <AvatarFallback>P</AvatarFallback>
            </Avatar>
          </div>
          <div className="grid flex-1 gap-1">
            <label htmlFor="email">Email</label>
            <Input
              className="border-2 focus:border-black focus-visible:border-b-black border-black bg-white p-2 shadow-[3px_3px_0px_0px_#323232] disabled"
              id="email"
              value={email}
              disabled
            />
          </div>
          <div className="grid flex-1 gap-1">
            <label htmlFor="name">Nama</label>
            <Input
              className="border-2 focus:border-black focus-visible:border-b-black border-black bg-white p-2 shadow-[3px_3px_0px_0px_#323232]"
              id="name"
              placeholder="Isi nama anda"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="grid flex-1 gap-1">
            <label htmlFor="image_profile">Foto Profil</label>
            <Input
              className="border-2 focus:border-black focus-visible:border-b-black border-black px-2 bg-white shadow-[3px_3px_0px_0px_#323232]"
              id="image_profile"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
            <span className="text-yellow-600 text-xs">
              Hanya masukkan file jika ingin merubah foto profil
            </span>
          </div>
          <Button
            variant="brutalism"
            size="md"
            className="self-end mt-2 font-bold bg-red-600 text-white border-black"
            type="submit"
          >
            {loading && <Spinner />}
            Ubah
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
