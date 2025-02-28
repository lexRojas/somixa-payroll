import { CustomFlowbiteTheme } from "flowbite-react/components/Flowbite";

export const customThemeTableHead: CustomFlowbiteTheme = {
  table: {
    body: {
      base: "group/body",
      cell: {
        base: "px-3 py-1 ",
      },
    },
    head: {
      base: "group/head text-xs uppercase text-gray-100 dark:text-gray-700",
      cell: {
        base: "bg-gray-300 px-6 py-2 group-first/head:first:rounded-tl-lg group-first/head:last:rounded-tr-lg dark:bg-yellow-100",
      },
    },
  },
};

export const customThemePagination: CustomFlowbiteTheme = {
  pagination: {
    base: "text-xs",
    layout: {
      table: {
        base: "text-gray-700 dark:text-gray-400",
        span: "font-semibold text-gray-900 dark:text-white",
      },
    },
    pages: {
      base: "xs:mt-0 mt-0  inline-flex items-center -space-x-px",
      showIcon: "inline-flex",
      previous: {
        base: "ml-0 text-xs rounded-l-lg border border-gray-300 bg-white px-3 py-2 leading-tight text-gray-500 enabled:hover:bg-gray-100 enabled:hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 enabled:dark:hover:bg-gray-700 enabled:dark:hover:text-white",
        icon: "h-4 w-4",
      },
      next: {
        base: "rounded-r-lg text-xs border border-gray-300 bg-white px-3 py-2 leading-tight text-gray-500 enabled:hover:bg-gray-100 enabled:hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 enabled:dark:hover:bg-gray-700 enabled:dark:hover:text-white",
        icon: "h-4 w-4",
      },
      selector: {
        base: "w-12 border border-gray-300  py-2 leading-tight text-gray-500 enabled:hover:bg-gray-100 enabled:hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 enabled:dark:hover:bg-gray-700 enabled:dark:hover:text-white",
        active:
          "bg-cyan-50 text-cyan-600 hover:bg-cyan-100 hover:text-cyan-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white",
        disabled: "cursor-not-allowed opacity-50",
      },
    },
  },
};

export const customThemeTextInput: CustomFlowbiteTheme["textInput"] = {
  field: {
    input: {
      sizes: {
        cus: "p-1  sm:text-xl font-semibold  text-center",
      },
    },
  },
};
