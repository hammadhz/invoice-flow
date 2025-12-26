import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12 },
  header: { marginBottom: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottom: "1 solid #000",
    marginTop: 20,
    paddingBottom: 5,
  },
  tableRow: {
    flexDirection: "row",
    marginVertical: 5,
  },
});

export default function InvoicePDF({ invoice }: any) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Invoice</Text>
          <Text>Invoice #: {invoice.number}</Text>
          <Text>Date: {new Date(invoice.createdAt).toDateString()}</Text>
        </View>

        <View>
          <Text>Bill To:</Text>
          <Text>{invoice.client.name}</Text>
          <Text>{invoice.client.email}</Text>
        </View>

        <View style={styles.tableHeader}>
          <Text style={{ width: "50%" }}>Item</Text>
          <Text>Qty</Text>
          <Text>Price</Text>
          <Text>Total</Text>
        </View>

        {invoice.items.map((item: any) => (
          <View key={item.id} style={styles.tableRow}>
            <Text style={{ width: "50%" }}>{item.title}</Text>
            <Text>{item.quantity}</Text>
            <Text>${item.price}</Text>
            <Text>${item.price * item.quantity}</Text>
          </View>
        ))}

        <View style={{ marginTop: 20 }}>
          <Text>Total: ${invoice.total.toFixed(2)}</Text>
        </View>
      </Page>
    </Document>
  );
}
