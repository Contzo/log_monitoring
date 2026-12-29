import Table from "../../lib/ui/Table";
import SecondaryButton from "./SecondaryButton";

interface PaginationProps {
  hasNewer: boolean;
  hasOlder: boolean;
  handleNewer: () => void;
  handleOlder: () => void;
}
export default function Pagination(props: PaginationProps) {
  return (
    <Table.Footer class="flex justify-end mt-2 gap-2">
      <SecondaryButton disabled={!props.hasNewer} onClick={props.handleNewer}>
        Newer
      </SecondaryButton>
      <SecondaryButton disabled={!props.hasOlder} onClick={props.handleOlder}>
        Older
      </SecondaryButton>
    </Table.Footer>
  );
}
