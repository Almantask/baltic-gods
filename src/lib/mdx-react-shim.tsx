import type { ComponentType } from "react";

type MDXComponents = Record<string, ComponentType<unknown>>;

/**
 * Stands in for `@mdx-js/react`, whose context provider cannot run in server
 * components. MDX pages are rendered at build time and take no overrides.
 */
export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return components;
}
