import type {IconType} from "react-icons";

export type Icon = IconType | CarbonIconComponent;

export type LinkLabel = {
  href: string;
  label: string;
  icon?: Icon;
};

export type LinkSns = {
  href: string;
  ariaLabel: string;
  icon: Icon;
};

export type JsonWorks = {
  date: string;
  title: string;
  venue?: string;
  track?: string;
  link?: string;
  link_tag?: string;
  tags?: string[];
};

export type JsonPublications = {
  date: string;
  title: string;
  info?: string;
  link?: string;
  link_tag?: string;
  tags?: string[];
};

export type JsonPapers = {
  year: number;
  month: number;
  title: string;
  authors: string[];
  index_me?: number;
  venue?: string;
  venue_short?: string;
  arxiv_id?: string;
  core_rank?: string;
  doi?: string;
  pages?: string;
  address?: string;
  link_href?: string;
  link_label?: string;
  tags?: string[];
};

export type JsonPresentations = {
  year: number;
  month: number;
  title: string;
  authors: string[];
  // Omit when the source does not identify the presenter.
  index_presenter?: number;
  index_me: number;
  event?: string;
  link_href?: string;
  link_label?: string;
  tags?: string[];
};

export type JsonAwards = {
  date: string;
  category?: "award" | "grant" | "scholarship";
  title: string;
  title_en?: string;
  work_title?: string;
  event?: string;
  organization?: string;
  organization_en?: string;
  amount?: string;
  link?: string;
  link_tag?: string;
  tags?: string[];
};
