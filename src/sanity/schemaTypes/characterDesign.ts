import { defineType, defineField } from "sanity";

export default defineType({
  name: "characterDesign",
  title: "Character Design",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Character Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Anime", value: "anime" },
          { title: "Fury Art", value: "furyArt" },
          { title: "DnD", value: "dnd" },
          { title: "Character Art", value: "characterArt" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      type: "image",
      title: "Image",
      description: "Upload PNG or JPG image only.",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      // ❌ validation hata do — slug khud handle karta hai
    }),
  ],
});
