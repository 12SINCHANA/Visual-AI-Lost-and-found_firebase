"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Image as ImageIcon, Loader2, Upload } from "lucide-react";
import Image from "next/image";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

const formSchema = z.object({
  location: z.string().min(2, { message: "Location must be at least 2 characters." }),
  category: z.string({ required_error: "Please select a category." }),
  image: z
    .any()
    .refine((files) => files?.[0], "Image is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
});

type FormSchema = z.infer<typeof formSchema>;

export type FindItemFormValues = {
  photoDataUri: string;
  category: string;
  location: string;
}

interface FindItemFormProps {
  onSubmit: (values: FindItemFormValues) => void;
  isLoading: boolean;
}

const itemCategories = [
  "Keys",
  "Wallet",
  "Phone",
  "Documents",
  "Bag",
  "Electronics",
  "Clothing",
  "Other",
];

export function FindItemForm({ onSubmit, isLoading }: FindItemFormProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isReadingFile, setIsReadingFile] = useState(false);

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };
  
  async function handleSubmit(values: FormSchema) {
    setIsReadingFile(true);
    const file = values.image[0] as File;
    const photoDataUri = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
    setIsReadingFile(false);

    onSubmit({
      photoDataUri,
      category: values.category,
      location: values.location,
    });
  }

  const isSubmitting = isLoading || isReadingFile;

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="grid md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {itemCategories.map((category) => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Central Park, NYC" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Image</FormLabel>
                  <FormControl>
                    <div className="w-full">
                      <label htmlFor="image-upload" className="relative cursor-pointer block w-full aspect-video rounded-lg border-2 border-dashed border-border hover:border-primary transition-colors flex items-center justify-center bg-muted/50 overflow-hidden">
                        {preview ? (
                          <Image src={preview} alt="Item preview" fill style={{objectFit: "cover"}} />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <ImageIcon className="h-10 w-10" />
                            <span>Click or drag to upload image</span>
                          </div>
                        )}
                      </label>
                      <Input 
                        id="image-upload"
                        type="file" 
                        className="sr-only"
                        accept="image/*"
                        disabled={isSubmitting}
                        onChange={(e) => {
                          field.onChange(e.target.files);
                          handleImageChange(e);
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="md:col-span-2 flex justify-end">
              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto" size="lg">
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="mr-2 h-4 w-4" />
                )}
                Find My Item
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
