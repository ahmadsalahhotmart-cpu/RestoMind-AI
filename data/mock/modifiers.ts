import type { Modifier, ModifierGroup } from "@/types/menu";

export const mockModifierGroups: ModifierGroup[] = [
  {
    id: "mod_group_size",
    name: "Size",
    nameAr: "الحجم",
    minSelect: 1,
    maxSelect: 1,
    isRequired: true,
  },
  {
    id: "mod_group_cheese",
    name: "Cheese",
    nameAr: "الجبن",
    minSelect: 0,
    maxSelect: 2,
    isRequired: false,
  },
  {
    id: "mod_group_sauce",
    name: "Sauce",
    nameAr: "الصوص",
    minSelect: 0,
    maxSelect: 3,
    isRequired: false,
  },
  {
    id: "mod_group_spice",
    name: "Spice Level",
    nameAr: "درجة الحار",
    minSelect: 1,
    maxSelect: 1,
    isRequired: false,
  },
];

export const mockModifiers: Modifier[] = [
  {
    id: "mod_size_regular",
    groupId: "mod_group_size",
    name: "Regular",
    nameAr: "عادي",
    priceDelta: 0,
  },
  {
    id: "mod_size_large",
    groupId: "mod_group_size",
    name: "Large",
    nameAr: "كبير",
    priceDelta: 8,
  },
  {
    id: "mod_cheddar",
    groupId: "mod_group_cheese",
    name: "Extra Cheddar",
    nameAr: "شيدر إضافي",
    priceDelta: 5,
  },
  {
    id: "mod_smoky_sauce",
    groupId: "mod_group_sauce",
    name: "Smoky Sauce",
    nameAr: "صوص سموكي",
    priceDelta: 3,
  },
  {
    id: "mod_bbq",
    groupId: "mod_group_sauce",
    name: "BBQ Sauce",
    nameAr: "صوص باربكيو",
    priceDelta: 3,
  },
  {
    id: "mod_spice_mild",
    groupId: "mod_group_spice",
    name: "Mild",
    nameAr: "خفيف",
    priceDelta: 0,
  },
  {
    id: "mod_spice_hot",
    groupId: "mod_group_spice",
    name: "Hot",
    nameAr: "حار",
    priceDelta: 0,
  },
];
