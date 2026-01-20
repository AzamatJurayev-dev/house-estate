import { usePermission } from "~/hooks/usePermession";

const PermissionWrapper = ({
  perm,
  children,
}: {
  perm: string[];
  children: React.ReactNode;
}) => {
  const hasPerm = usePermission(perm);

  if (!hasPerm) return null;

  return <>{children}</>;
};

export default PermissionWrapper;
